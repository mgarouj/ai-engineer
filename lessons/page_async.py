"""Makes asyncio and FastAPI work in the page. A browser has no threads and no sockets, so this file replaces the parts that need them."""
import asyncio, sys, time, types

class _Clock:
    """Python normally waits for the network here. In the page there is no network: we only sleep."""
    def select(self, timeout=None):
        if timeout is None: raise RuntimeError("Every task waits, and nothing can wake them up (a deadlock).")
        if timeout > 0: time.sleep(timeout)
        return []

class _Loop(asyncio.BaseEventLoop):
    def __init__(self): super().__init__(); self._selector = _Clock()
    def _process_events(self, events): pass
    def _write_to_self(self): pass
    def run_in_executor(self, executor, function, *args):
        f = self.create_future()
        try: f.set_result(function(*args))
        except Exception as e: f.set_exception(e)
        return f

def run(main, *, debug=None, loop_factory=None):
    before = asyncio._get_running_loop(); asyncio._set_running_loop(None); loop = _Loop()
    try: return loop.run_until_complete(main)
    finally:
        left = asyncio.all_tasks(loop)
        for t in left: t.cancel()
        if left: loop.run_until_complete(asyncio.gather(*left, return_exceptions=True))
        loop.run_until_complete(loop.shutdown_asyncgens()); loop.close(); asyncio._set_running_loop(before)

def install(web=False):
    asyncio.run = run
    if not web or "fastapi.testclient" in sys.modules: return
    import anyio.to_thread, httpx
    async def run_sync(function, *args, **k): return function(*args)
    anyio.to_thread.run_sync = run_sync
    class TestClient:
        def __init__(self, app, base_url="http://testserver", headers=None, raise_server_exceptions=True, **k): self.app, self.base, self.headers, self.up = app, base_url, headers or {}, raise_server_exceptions
        def request(self, method, url, **k):
            async def go():
                async with httpx.AsyncClient(transport=httpx.ASGITransport(app=self.app, raise_app_exceptions=self.up), base_url=self.base, headers=self.headers) as c: return await c.request(method, url, **k)
            return run(go())
    for m in "get post put patch delete options head".split(): setattr(TestClient, m, (lambda m: lambda self, url, **k: self.request(m.upper(), url, **k))(m))
    page = types.ModuleType("fastapi.testclient"); page.TestClient = TestClient; sys.modules["fastapi.testclient"] = page
