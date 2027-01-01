// Made by build.py from step4/*.md. Edit those files, not this one.
Object.assign(LESSONS, {
"Leaffliction::Images::Pixels, channels and color spaces": {
"level": 2,
"overview": [
{
"h": "<p>For a computer, a photo is a <strong>table of numbers</strong>. Each small square is a <strong>pixel</strong>, and each pixel has three numbers: how much red, how much green and how much blue.</p><p>These three layers are the <strong>channels</strong>. A color space is a way to write a color with numbers. RGB is one, HSV is another one.</p>"
}
],
"course": [
{
"h": "<h3>A photo is an array</h3><p>The shape is (height, width, channels). The numbers go from 0 (nothing) to 255 (maximum), and their type is <code>uint8</code>.</p><p><strong>Example 1: an image is an array</strong></p>"
},
{
"c": "import matplotlib.pyplot as plt\nimport numpy as np\n\nimage = (plt.imread(\"leaf.png\")[:, :, :3] * 255).astype(np.uint8)\nprint(image.shape, image.dtype)\nprint(\"top left pixel:  \", image[0, 0])\nprint(\"one leaf pixel:  \", image[100, 120])\nplt.imshow(image)\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(192, 256, 3) uint8\ntop left pixel:   [167 166 171]\none leaf pixel:   [ 53 104  42]</pre><img src=\"assets/outputs/pixels-channels-and-color-spaces-1.png\" width=\"607\" height=\"459\" alt=\"an image is an array\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>plt.imread</code> gives numbers from 0 to 1. <code>[:, :, :3]</code> keeps red, green and blue. <code>* 255</code> and <code>uint8</code> give whole numbers from 0 to 255.</li><li>The shape says: 192 pixels high, 256 pixels wide, 3 colors.</li><li>The pixel at the top left has three numbers that are almost equal: it is gray.</li><li>At row 100 and column 120, green (104) is the biggest.</li></ul><p>The leaf pixel has a big number in the middle: it is green. In <code>image[100, 120]</code>, the <strong>row comes first</strong>, then the column.</p><p>All the leaf photos of this step are drawings made by a program. They are not real plants, but the work is the same as with your real photos.</p><h3>Look at one channel</h3><p><strong>Example 2: one picture for each color</strong></p>"
},
{
"c": "import matplotlib.pyplot as plt\n\nimage = plt.imread(\"leaf.png\")[:, :, :3]\nfigure, axes = plt.subplots(1, 3, figsize=(10, 3))\nfor i, name in enumerate([\"red\", \"green\", \"blue\"]):\n    axes[i].imshow(image[:, :, i], cmap=\"gray\", vmin=0, vmax=1)\n    axes[i].set_title(name)\n    axes[i].axis(\"off\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/pixels-channels-and-color-spaces-2.png\" width=\"874\" height=\"233\" alt=\"one picture for each color\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>image[:, :, i]</code> takes one channel: 0 is red, 1 is green, 2 is blue.</li><li><code>cmap=&quot;gray&quot;</code> draws it in gray. <code>vmin=0, vmax=1</code> uses the same scale for the three pictures.</li><li><code>axis(&quot;off&quot;)</code> hides the numbers around the picture.</li></ul><p>A light place means \"a lot of this color\". The brown spots are light in the red channel. This is how a program can find them.</p><h3>Gray images</h3><p>A gray image has one number per pixel. The eye sees green better than blue, so the three channels do not have the same weight: <code>gray = 0.299 × red + 0.587 × green + 0.114 × blue</code></p><h3>HSV: the color in one number</h3><p>In RGB, a dark green and a light green have very different numbers. HSV separates the color from the light:</p><div class=\"scroll\"><table><tr><th>Letter</th><th>Meaning</th></tr><tr><td>H, hue</td><td>which color: red, yellow, green, blue...</td></tr><tr><td>S, saturation</td><td>strong color, or almost gray</td></tr><tr><td>V, value</td><td>dark or light</td></tr></table></div><p>With HSV, \"find the green parts\" is only a condition on H, even when the photo is dark.</p><h3>The trap of uint8</h3><p>A <code>uint8</code> cannot be more than 255. If you go past the end, it starts again from 0, without any error:</p><p><strong>Example 3: a pixel that is too big</strong></p>"
},
{
"c": "import numpy as np\n\npixel = np.array([250], dtype=np.uint8)\nprint(pixel + np.uint8(10))\nprint(np.clip(pixel.astype(int) + 10, 0, 255).astype(np.uint8))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[4]\n[255]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>250 + 10 = 260, but a <code>uint8</code> stops at 255. It starts again from 0, and we get 4: almost black.</li><li>In the second line, <code>astype(int)</code> gives more space. Then <code>np.clip</code> cuts 260 at 255.</li></ul><p>So convert before you calculate, use <code>np.clip</code>, then convert back.</p>"
}
],
"begin": "import matplotlib.pyplot as plt\n\nimage = plt.imread(\"leaf.png\")[:, :, :3]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Find how much of the photo <code>leaf.png</code> is green: the share of pixels where green is the biggest channel.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>One question per pixel:</strong> is green bigger than red, and bigger than blue?</li><li><strong>No loop:</strong> compare whole channels. The result is a table of True and False.</li><li><strong>The mean of True and False</strong> is the share of True, because True counts as 1.</li></ol>"
}
],
"solution": [
{
"c": "# to draw charts\nimport matplotlib.pyplot as plt\n\n# read the photo, and keep only red, green and blue\nimage = plt.imread(\"leaf.png\")[:, :, :3]\n# one table for each channel\nred, green, blue = image[:, :, 0], image[:, :, 1], image[:, :, 2]\n# True where green is bigger than both others\nis_green = (green > red) & (green > blue)\n# the mean of True and False is the share\nprint(is_green.shape, f\"{is_green.mean():.1%} of the photo is green\")\n# show the True places in white\nplt.imshow(is_green, cmap=\"gray\")\n# show the image\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(192, 256) 34.3% of the photo is green</pre><img src=\"assets/outputs/pixels-channels-and-color-spaces-solution.png\" width=\"607\" height=\"459\" alt=\"Pixels, channels and color spaces\" loading=\"lazy\"></div></div>"
}
],
"starter": "import numpy as np\n\ndef to_gray(image):\n    pass\n\ndef brighter(image, amount):\n    pass\n\ndef flip_channels(image):\n    pass\n\n\nimage = np.array([[[255, 0, 0], [0, 255, 0], [10, 20, 250]]], dtype=np.uint8)\nprint(to_gray(image))\nprint(brighter(image, 20))\nprint(flip_channels(image))\n",
"tests": "import numpy as np\nim = np.random.default_rng(0).integers(0, 256, (6, 5, 3)).astype(np.uint8); keep = im.copy()\ng = to_gray(im)\nassert g is not None, \"to_gray returns nothing yet.\"\nassert g.shape == (6, 5), f\"A gray image has one number per pixel: the shape should be (6, 5), but it is {g.shape}.\"\nassert g.dtype == np.uint8, f\"to_gray should return uint8, but it returns {g.dtype}.\"\nw = im[..., 0] * .299 + im[..., 1] * .587 + im[..., 2] * .114\nassert np.abs(g.astype(int) - w).max() < .51, \"The gray values are wrong. Check the three weights, and round before you convert to uint8.\"\nb = brighter(im, 60)\nassert b is not None, \"brighter returns nothing yet.\"\nassert b.dtype == np.uint8, f\"brighter should return uint8, but it returns {b.dtype}.\"\nassert (b == np.minimum(im.astype(int) + 60, 255)).all(), \"brighter is wrong for light pixels. 250 + 60 must give 255, not 54.\"\nassert (brighter(im, -80) == np.maximum(im.astype(int) - 80, 0)).all(), \"With a negative amount, no number may go under 0.\"\nf = flip_channels(im)\nassert f is not None, \"flip_channels returns nothing yet.\"\nassert f.shape == im.shape and (f[..., 0] == im[..., 2]).all() and (f[..., 1] == im[..., 1]).all(), \"flip_channels should exchange the first and the last channel, and nothing else.\"\nassert (im == keep).all(), \"You changed the image that you received.\"\n",
"practice": [
{
"h": "<p>Write three functions. The images are RGB arrays of type <code>uint8</code>, with the shape (height, width, 3).</p><ol><li><code>to_gray(image)</code> returns a gray <code>uint8</code> image with the shape (height, width). Use the three weights of the course, and round.</li><li><code>brighter(image, amount)</code> adds <code>amount</code> to every number and returns a <code>uint8</code> image. Nothing may go past 0 or 255. <code>amount</code> can be negative.</li><li><code>flip_channels(image)</code> returns the same image with the channels in the opposite order: blue, green, red.</li></ol><p>Do not change the image that you receive, and do not use a loop.</p>"
}
],
"hints": [
"<code>image @ np.array([0.299, 0.587, 0.114])</code> multiplies and adds the three channels at once.",
"<code>image.astype(int) + amount</code>, then <code>np.clip(..., 0, 255)</code>, then <code>.astype(np.uint8)</code>.",
"<code>[::-1]</code> turns a list around. On the last axis: <code>image[:, :, ::-1]</code>."
],
"quiz": [
{
"q": "What is <code>image[100, 120]</code>?",
"right": "the pixel in row 100, column 120",
"wrong": [
"the pixel in column 100, row 120",
"the first 100 pixels"
],
"see": 0,
"why": "The row comes first."
},
{
"q": "Why is HSV good to find the green parts of a photo?",
"right": "the color is one number, separate from the light",
"wrong": [
"it has more pixels",
"it has no dark colors"
],
"see": 3,
"why": "In RGB, a dark green and a light green have very different numbers."
},
{
"q": "A <code>uint8</code> pixel is 250, and you add 10. What do you get?",
"right": "4",
"wrong": [
"260",
"an error"
],
"see": 4,
"why": "After 255 it starts again from 0. Convert first, and use <code>np.clip</code>."
}
],
"summary": [
{
"h": "<p>For a computer, a photo is a table of numbers: (height, width, 3). The three numbers of a pixel are red, green and blue.</p><h3>What to remember</h3><ul><li><code>image[row, column]</code>: the row comes first.</li><li>RGB mixes color and light. HSV keeps the color in one number, so it is better to find a color.</li><li>A <code>uint8</code> value goes from 0 to 255, and then starts again at 0. Convert before you calculate.</li></ul>"
}
]
},
"Leaffliction::Images::OpenCV basics": {
"level": 2,
"overview": [
{
"h": "<p><strong>OpenCV</strong> is the most used library for images. It reads and writes files, changes colors, resizes, finds shapes, and it is very fast.</p><p>In Python it is called <code>cv2</code>. You will use it in the whole project.</p>"
}
],
"course": [
{
"h": "<h3>Read a file</h3><p><strong>Example 1: read an image with OpenCV</strong></p>"
},
{
"c": "import cv2\n\nimage = cv2.imread(\"leaf.png\")\nprint(image.shape, image.dtype)\nprint(\"a file that does not exist:\", cv2.imread(\"nothing.png\"))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(192, 256, 3) uint8\na file that does not exist: None</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>cv2</code> is the name of OpenCV in Python.</li><li>The image is an array with the shape (192, 256, 3).</li><li>For a file that does not exist, there is no error. You get <code>None</code>, and the program breaks later. So always check it.</li></ul><p>Two traps on two lines:</p><ul><li>If the file does not exist, OpenCV gives <strong>no error</strong>. It returns <code>None</code>, and your program stops later with a strange message. So test for <code>None</code> directly.</li><li>OpenCV reads the channels in the order <strong>blue, green, red</strong> (BGR), not RGB.</li></ul><h3>BGR and RGB</h3><p><strong>Example 2: the wrong colors</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\n\nbgr = cv2.imread(\"leaf.png\")\nrgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)\nfigure, axes = plt.subplots(1, 2, figsize=(9, 3.4))\naxes[0].imshow(bgr); axes[0].set_title(\"forgotten: still BGR\")\naxes[1].imshow(rgb); axes[1].set_title(\"converted to RGB\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/opencv-basics-2.png\" width=\"836\" height=\"332\" alt=\"the wrong colors\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>OpenCV gives blue, green, red. Matplotlib wants red, green, blue.</li><li>On the left we forgot to convert, so red and blue are exchanged.</li><li><code>cvtColor(bgr, cv2.COLOR_BGR2RGB)</code> puts them in the right order.</li></ul><p>The spots became blue on the left. A simple rule: convert to RGB just after <code>imread</code>, and back to BGR just before <code>imwrite</code>.</p><h3>The other functions of every day</h3><div class=\"scroll\"><table><tr><th>Command</th><th>What it does</th></tr><tr><td><code>cv2.cvtColor(image, cv2.COLOR_RGB2HSV)</code></td><td>change the color space</td></tr><tr><td><code>cv2.resize(image, (width, height))</code></td><td>change the size</td></tr><tr><td><code>cv2.imwrite(&quot;new.png&quot;, bgr)</code></td><td>save a file</td></tr><tr><td><code>cv2.rectangle(image, (x1, y1), (x2, y2), color, 2)</code></td><td>draw a rectangle, <strong>in</strong> the image</td></tr><tr><td><code>cv2.circle(image, (x, y), radius, color, -1)</code></td><td>draw a full circle, <strong>in</strong> the image</td></tr></table></div><p>In OpenCV, the hue goes from 0 to <strong>179</strong>, not to 360: it must fit in a <code>uint8</code>. Green is near 60.</p><h3>x, y or row, column?</h3><p>This is the most common mistake:</p><ul><li>NumPy: <code>image[row, column]</code>, so <code>image[y, x]</code></li><li>OpenCV functions: <code>(x, y)</code> and <code>(width, height)</code></li></ul><h3>Cut a part</h3><p>A cut is only a NumPy slice: <code>image[top:bottom, left:right]</code>. A slice shares the memory of the photo. Use <code>.copy()</code> if you want to draw on it.</p>"
}
],
"begin": "import cv2\nimport matplotlib.pyplot as plt\n\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\n\n# write your code here\n",
"solved": [
{
"h": "<p>Draw a red circle around the lower spot of <code>leaf.png</code>, near x = 104 and y = 133. Then show this part alone.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Read, then convert</strong> to RGB.</li><li><strong>Copy before you draw,</strong> because the OpenCV functions change the image that you give them.</li><li><strong>The center is (x, y)</strong> for OpenCV: (104, 133).</li><li><strong>To cut,</strong> the rows come first: y from 93 to 173, then x from 64 to 144.</li></ol>"
}
],
"solution": [
{
"c": "# OpenCV, for the images\nimport cv2\n# to draw charts\nimport matplotlib.pyplot as plt\n\n# read the photo, and change BGR into RGB\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\n# a copy, so the photo itself does not change\ndrawn = image.copy()\n# center, radius, red, and a line of 2 pixels\ncv2.circle(drawn, (104, 133), 22, (255, 0, 0), 2)\n# rows (y) first, then columns (x): 40 pixels on each side\npart = image[93:173, 64:144]\n# two images side by side\nfigure, axes = plt.subplots(1, 2, figsize=(9, 3.4))\n# the photo with the circle\naxes[0].imshow(drawn)\n# the part alone\naxes[1].imshow(part)\n# show them\nplt.show()\n# 80 × 80 pixels, 3 channels\nprint(part.shape)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(80, 80, 3)</pre><img src=\"assets/outputs/opencv-basics-solution.png\" width=\"798\" height=\"339\" alt=\"OpenCV basics\" loading=\"lazy\"></div></div>"
}
],
"starter": "import cv2\n\ndef load(path):\n    pass\n\ndef cut(image, x, y, width, height):\n    pass\n\ndef mark(image, x, y, width, height):\n    pass\n\n\nimage = load(\"leaf.png\")\nprint(image)\n",
"tests": "import cv2, numpy as np\na = np.zeros((8, 10, 3), np.uint8); a[:, :, 0] = 200; a[2, 3] = (1, 2, 3)\ncv2.imwrite(\"zz-test.png\", a[:, :, ::-1])\nr = load(\"zz-test.png\")\nassert r is not None, \"load returns nothing yet.\"\nassert r.shape == (8, 10, 3) and tuple(r[2, 3]) == (1, 2, 3), f\"The channels are not in the order RGB. The pixel should be (1, 2, 3), but it is {tuple(int(v) for v in r[2, 3])}.\"\ntry: load(\"no-photo.png\")\nexcept FileNotFoundError as e: assert \"no-photo.png\" in str(e), \"Write the path in the message of the error.\"\nexcept Exception as e: raise AssertionError(f\"For a missing file, raise a FileNotFoundError, not a {type(e).__name__}.\")\nelse: raise AssertionError(\"For a missing file, load should raise a FileNotFoundError. cv2.imread returns None in this case.\")\nim = np.random.default_rng(0).integers(0, 200, (40, 60, 3)).astype(np.uint8); keep = im.copy()\nc = cut(im, 30, 5, 12, 20)\nassert c is not None, \"cut returns nothing yet.\"\nassert c.shape == (20, 12, 3), f\"The part should have 20 rows and 12 columns, but its shape is {c.shape}. Rows come first in NumPy.\"\nassert (c == im[5:25, 30:42]).all(), \"cut does not take the right place. x is a column and y is a row.\"\nc[:] = 0\nassert (im == keep).all(), \"cut should return a copy: a change in the part also changed the original.\"\nm = mark(im, 30, 5, 12, 20)\nassert m is not None, \"mark returns nothing yet.\"\nassert m.shape == im.shape, \"mark should return the whole image.\"\nassert (im == keep).all(), \"mark changed the original. Draw on a copy.\"\nred = (m == (255, 0, 0)).all(-1)\nassert red.any(), \"I see no pure red pixel (255, 0, 0).\"\nys, xs = np.nonzero(red)\nassert abs(int(xs.min()) - 30) <= 1 and abs(int(xs.max()) - 42) <= 1 and abs(int(ys.min()) - 5) <= 1 and abs(int(ys.max()) - 25) <= 1, f\"The rectangle is not at the right place: it goes from x = {xs.min()} to {xs.max()} and from y = {ys.min()} to {ys.max()}.\"\nassert not red[8:22, 33:39].any(), \"The rectangle should be empty inside: only a line of 1 pixel.\"\n",
"practice": [
{
"h": "<ol><li><code>load(path)</code> returns the photo in <strong>RGB</strong>. If the file cannot be read, it raises a <code>FileNotFoundError</code> with the path in the message.</li><li><code>cut(image, x, y, width, height)</code> returns a <strong>copy</strong> of this rectangle. (x, y) is its top left corner.</li><li><code>mark(image, x, y, width, height)</code> returns a copy of the whole image with a red rectangle (255, 0, 0) around this part, 1 pixel thick. The original does not change.</li></ol>"
}
],
"hints": [
"<code>if image is None: raise FileNotFoundError(f&quot;cannot read {path}&quot;)</code>.",
"<code>image[y:y + height, x:x + width].copy()</code>.",
"<code>cv2.rectangle(copy, (x, y), (x + width, y + height), (255, 0, 0), 1)</code>."
],
"quiz": [
{
"q": "The file does not exist. What does <code>cv2.imread</code> do?",
"right": "it returns <code>None</code>, without an error",
"wrong": [
"it stops with a clear error",
"it returns a black image"
],
"see": 0,
"why": "So test for <code>None</code> directly."
},
{
"q": "Your orange spots are blue on the screen. What did you forget?",
"right": "to convert BGR to RGB",
"wrong": [
"to resize the photo",
"to divide by 255"
],
"see": 1,
"why": "OpenCV reads blue, green, red."
},
{
"q": "In which order does <code>cv2.resize</code> want the size?",
"right": "(width, height)",
"wrong": [
"(height, width)",
"(channels, width)"
],
"see": 3,
"why": "OpenCV functions use x, y. NumPy uses row, column."
}
],
"summary": [
{
"h": "<p>OpenCV (<code>cv2</code>) reads, changes and writes images very fast. It has some surprises that you must know.</p><h3>What to remember</h3><ul><li>It reads the colors as <strong>BGR</strong>, and not RGB. Convert before you show the photo.</li><li><code>cv2.imread</code> gives <code>None</code> if the file does not exist, without an error.</li><li>OpenCV functions want (width, height). NumPy uses (row, column).</li></ul>"
}
]
},
"Leaffliction::Images::Resize and normalize": {
"level": 1,
"overview": [
{
"h": "<p>A network wants images of the <strong>same size</strong>, with <strong>small numbers</strong>. So before the training you do two things: resize all the photos, and normalize the values.</p><p>It is the same idea as the feature scaling of your first project.</p>"
}
],
"course": [
{
"h": "<h3>Resize</h3><p><strong>Example 1: the same leaf in three sizes</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\n\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\nfigure, axes = plt.subplots(1, 3, figsize=(10, 3.4))\nfor ax, size in zip(axes, (128, 32, 12)):\n    small = cv2.resize(image, (size, size), interpolation=cv2.INTER_AREA)\n    ax.imshow(small)\n    ax.set_title(f\"{size} x {size}\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/resize-and-normalize-1.png\" width=\"914\" height=\"321\" alt=\"the same leaf in three sizes\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>cv2.resize</code> wants (width, height).</li><li><code>INTER_AREA</code> is the good choice to make an image smaller: it takes the mean of the pixels.</li><li>With fewer pixels, the small details disappear.</li></ul><p>With 12 × 12 pixels, you still see something brown, but not the rings. Which disease is it? You cannot know, and neither can the network. A bigger size keeps more details, but 2 times more in each direction means <strong>4 times more pixels</strong> to calculate.</p><p>Common choices are 128, 224 or 256. The lessons use 32, because your browser does the calculations.</p><h3>Which interpolation?</h3><ul><li>To make an image smaller: <code>cv2.INTER_AREA</code>. It takes the mean of each zone.</li><li>To make it bigger: <code>cv2.INTER_LINEAR</code> or <code>cv2.INTER_CUBIC</code>.</li></ul><h3>Do not crush the photo</h3><p><code>leaf.png</code> is 256 wide and 192 high. A resize to a square changes the shape of the leaf. You have two other ways:</p><ul><li><strong>cut</strong> a square in the middle (you can lose a part of the leaf)</li><li><strong>add a border</strong> to make a square, then resize</li></ul><p>If all your photos already have the same shape, a simple resize is fine.</p><h3>Normalize</h3><ol><li>Convert to <code>float32</code> and divide by 255: the values are now from 0 to 1.</li><li>Often, also remove the mean of each channel and divide by its std. Compute them on the <strong>training images only</strong>.</li></ol><p><strong>Example 2: prepare all the photos</strong></p>"
},
{
"c": "import glob\n\nimport cv2\nimport numpy as np\n\npaths = sorted(glob.glob(\"leaves/*/*.png\"))\nphotos = np.stack([cv2.cvtColor(cv2.imread(p), cv2.COLOR_BGR2RGB) for p in paths])\nx = photos.astype(np.float32) / 255\nprint(\"shape:\", x.shape)\nprint(\"mean of R, G, B:\", x.mean(axis=(0, 1, 2)).round(3))\nprint(\"std of R, G, B: \", x.std(axis=(0, 1, 2)).round(3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>shape: (140, 64, 64, 3)\nmean of R, G, B: [0.567 0.618 0.546]\nstd of R, G, B:  [0.191 0.121 0.236]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>glob.glob(&quot;leaves/*/*.png&quot;)</code> finds all the PNG files in the folders. <code>np.stack</code> puts the photos in one array.</li><li>The shape means: 140 photos, 64 × 64 pixels, 3 colors.</li><li><code>/ 255</code> changes the numbers from 0–255 to 0–1.</li><li>The mean of green is the biggest (0.618), because these are leaves.</li></ul><p><code>axis=(0, 1, 2)</code> means: over all photos, all rows and all columns. Only the channels stay.</p>"
}
],
"begin": "import cv2\nimport matplotlib.pyplot as plt\n\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\n\n# write your code here\n",
"solved": [
{
"h": "<p>Make a square image from <code>leaf.png</code> without changing the shape of the leaf: add a gray border.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The side of the square</strong> is the bigger of the two sizes: 256.</li><li><strong>What is missing?</strong> 256 − 192 = 64 rows, so 32 above and 32 below.</li><li><strong>If the number is odd,</strong> one side gets one row more: <code>top = missing // 2</code>, <code>bottom = missing - top</code>.</li><li><strong><code>cv2.copyMakeBorder</code></strong> adds the border.</li></ol>"
}
],
"solution": [
{
"c": "# OpenCV, for the images\nimport cv2\n# to draw charts\nimport matplotlib.pyplot as plt\n\n# read the photo, and change BGR into RGB\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\n# the size of the photo\nheight, width = image.shape[:2]\n# the side of the square is the longest side\nside = max(height, width)\n# half of what is absent, above and on the left\ntop, left = (side - height) // 2, (side - width) // 2\n# add the border on the four sides, in gray\nsquare = cv2.copyMakeBorder(image, top, side - height - top, left, side - width - left, cv2.BORDER_CONSTANT, value=(128, 128, 128))\n# the size before and after\nprint(image.shape, \"->\", square.shape)\n# draw it\nplt.imshow(square)\n# show it\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(192, 256, 3) -&gt; (256, 256, 3)</pre><img src=\"assets/outputs/resize-and-normalize-solution.png\" width=\"474\" height=\"459\" alt=\"Resize and normalize\" loading=\"lazy\"></div></div>"
}
],
"starter": "import cv2\nimport numpy as np\n\ndef prepare(image, size):\n    pass\n\ndef channel_stats(images):\n    pass\n\ndef normalize(images, mean, std):\n    pass\n\n\nimage = cv2.imread(\"leaf.png\")\nprint(prepare(image, 64))\n",
"tests": "import cv2, numpy as np\nim = np.full((40, 80, 3), 200, np.uint8); keep = im.copy()\np = prepare(im, 32)\nassert p is not None, \"prepare returns nothing yet.\"\nassert p.shape == (32, 32, 3), f\"The shape should be (32, 32, 3), but it is {p.shape}.\"\nassert p.dtype == np.float32, f\"prepare should return float32, but it returns {p.dtype}.\"\nassert p.max() <= 1.0001, f\"The values should go from 0 to 1, but the maximum is {p.max():.1f}. Divide by 255.\"\nassert abs(p[16, 16, 0] - 200 / 255) < .01, \"The middle of the image has a wrong value.\"\nassert p[2].max() < .01 and p[-3].max() < .01, \"For a wide image, the black border should be above and below. The image was crushed, or the border is on the wrong side.\"\nassert p[16, 0].max() > .7, \"For a wide image, do not add a border on the left and on the right.\"\nq = prepare(np.full((90, 30, 3), 200, np.uint8), 30)\nassert q.shape == (30, 30, 3) and q[15, 2].max() < .01 and q[1, 15].max() > .7, \"For a high image, the border should be on the left and on the right, half on each side.\"\nassert abs(q[15, 11:19].mean() - 200 / 255) < .1 and q[15, 25].max() < .01, \"Put half of the border on each side.\"\nassert prepare(np.zeros((33, 50, 3), np.uint8), 16).shape == (16, 16, 3), \"prepare should also work when the missing number of rows is odd.\"\nassert (im == keep).all(), \"You changed the image that you received.\"\nx = np.random.default_rng(1).random((5, 8, 9, 3)).astype(np.float32) * np.array([1, .5, .2], np.float32)\nr = channel_stats(x)\nassert r is not None and len(r) == 2, \"channel_stats should return two things: mean and std.\"\nm, s = r\nassert np.shape(m) == (3,) and np.shape(s) == (3,), f\"mean and std should have one value per channel: the shape (3,). You have {np.shape(m)} and {np.shape(s)}.\"\nassert np.allclose(m, x.mean((0, 1, 2)), atol=1e-4) and np.allclose(s, x.std((0, 1, 2)), atol=1e-4), \"The mean or the std is wrong. Use axis=(0, 1, 2).\"\nn = normalize(x, m, s)\nassert n is not None and n.shape == x.shape, \"normalize should return an array with the same shape.\"\nassert np.allclose(n.mean((0, 1, 2)), 0, atol=1e-3) and np.allclose(n.std((0, 1, 2)), 1, atol=1e-3), \"After normalize, each channel should have a mean of 0 and a std of 1.\"\nassert np.allclose(normalize(x, np.zeros(3), np.ones(3)), x), \"normalize must use the mean and the std that it receives.\"\n",
"practice": [
{
"h": "<ol><li><code>prepare(image, size)</code> makes a square image without changing the shape of the leaf: add a <strong>black</strong> border (half on each side), then resize to (size, size) with <code>INTER_AREA</code>. Return <code>float32</code> values from 0 to 1.</li><li><code>channel_stats(images)</code> receives an array (n, height, width, 3) and returns <code>(mean, std)</code>: one value per channel.</li><li><code>normalize(images, mean, std)</code> returns the images with the mean removed, divided by the std.</li></ol>"
}
],
"hints": [
"<code>side = max(image.shape[:2])</code>, then <code>cv2.copyMakeBorder(image, top, bottom, left, right, cv2.BORDER_CONSTANT, value=(0, 0, 0))</code>.",
"<code>images.mean(axis=(0, 1, 2))</code>.",
"Broadcasting does the rest: the last axis of the images has 3 values, like the mean."
],
"quiz": [
{
"q": "You use images 2 times bigger in each direction. How many more pixels are there?",
"right": "4 times",
"wrong": [
"2 times",
"8 times"
],
"see": 0,
"why": "More details, but also more work."
},
{
"q": "A photo is 256 × 192, and the network wants a square. How do you keep the shape of the leaf?",
"right": "add a border, then resize",
"wrong": [
"resize directly to a square",
"turn the photo"
],
"see": 2,
"why": "You can also cut a square in the middle."
},
{
"q": "On which images do you compute the mean of each channel?",
"right": "the training images only",
"wrong": [
"the validation images only",
"all the images"
],
"see": 3,
"why": "It is the same rule as in dslr."
}
],
"summary": [
{
"h": "<p>A network needs images of the same size, with small numbers. So resize, and then normalize.</p><h3>What to remember</h3><ul><li>Divide by 255 to get values from 0 to 1. Then subtract the mean and divide by the std of each channel.</li><li>2 times bigger in each direction is 4 times more pixels.</li><li>To keep the form of the object, add a border or cut a square before you resize.</li><li>The mean and the std come from the training images only.</li></ul>"
}
]
},
"Leaffliction::Images::Blur, mask and contours": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>mask</strong> is an image with only two values: 255 where the object is, 0 everywhere else. With a mask you can separate the leaf from the background, or the sick spots from the leaf.</p><p>A <strong>contour</strong> is the line around a white zone. It gives the size and the position.</p>"
}
],
"course": [
{
"h": "<h3>Blur first</h3><p>A photo has <strong>noise</strong>: small random differences between neighbours. A blur replaces each pixel by a mean of its neighbours, and the noise disappears.</p><p><strong>Example 1: before and after a blur</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\n\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\nfigure, axes = plt.subplots(1, 2, figsize=(9, 3.4))\naxes[0].imshow(image[60:120, 120:200]); axes[0].set_title(\"original\")\naxes[1].imshow(cv2.GaussianBlur(image, (7, 7), 0)[60:120, 120:200]); axes[1].set_title(\"blur 7 x 7\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/blur-mask-and-contours-1.png\" width=\"819\" height=\"332\" alt=\"before and after a blur\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>[60:120, 120:200]</code> cuts a small part of the photo, to see it better.</li><li><code>(7, 7)</code> means: each pixel becomes a mean of the 7 × 7 pixels around it. The near ones count more.</li><li>On the right, the small random points are gone.</li></ul><p>The size of the blur must be odd: 3, 5, 7... With a size that is too big, the small spots disappear too.</p><h3>A mask from the color</h3><p>The background is almost gray, so its <strong>saturation</strong> is low. The leaf has a strong color.</p><p><strong>Example 2: separate the leaf from the background</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\n\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\nsaturation = cv2.cvtColor(cv2.GaussianBlur(image, (5, 5), 0), cv2.COLOR_RGB2HSV)[:, :, 1]\nlimit, mask = cv2.threshold(saturation, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)\nprint(\"limit found by Otsu:\", limit)\nfigure, axes = plt.subplots(1, 3, figsize=(11, 3))\naxes[0].imshow(saturation, cmap=\"gray\"); axes[0].set_title(\"saturation\")\naxes[1].imshow(mask, cmap=\"gray\"); axes[1].set_title(\"mask\")\naxes[2].imshow(cv2.bitwise_and(image, image, mask=mask)); axes[2].set_title(\"leaf only\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>limit found by Otsu: 78.0</pre><img src=\"assets/outputs/blur-mask-and-contours-2.png\" width=\"1008\" height=\"277\" alt=\"separate the leaf from the background\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>In HSV, channel 1 is the saturation: how strong the color is.</li><li><code>threshold</code> gives a mask: 255 (white) over the limit, and 0 (black) under it. Otsu found the limit 78.</li><li><code>bitwise_and(..., mask=mask)</code> keeps the photo where the mask is white.</li></ul><p><strong>Otsu</strong> looks at the histogram and finds the best limit between the two groups. So you do not write a number that works for only one photo.</p><h3>A mask between two colors</h3><p><code>cv2.inRange(hsv, low, high)</code> keeps the pixels between two colors:</p><p><strong>Example 3: count the green pixels</strong></p>"
},
{
"c": "import cv2\nimport numpy as np\n\nhsv = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2HSV)\ngreen = cv2.inRange(hsv, np.array([35, 60, 30]), np.array([90, 255, 255]))\nprint(\"green pixels:\", int((green > 0).sum()))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>green pixels: 15806</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>low</code> and <code>high</code> have three numbers: the color, the saturation and the light.</li><li>The color must be between 35 and 90: these are the greens of OpenCV.</li><li><code>(green &gt; 0).sum()</code> counts the pixels that are inside: 15806.</li></ul><h3>Clean the mask</h3><ul><li><strong>Open</strong> (<code>cv2.MORPH_OPEN</code>) removes small white points.</li><li><strong>Close</strong> (<code>cv2.MORPH_CLOSE</code>) fills small black holes.</li></ul><h3>Contours</h3><p><strong>Example 4: find the leaf and measure it</strong></p>"
},
{
"c": "import cv2\n\nimage = cv2.imread(\"leaf.png\")\nsaturation = cv2.cvtColor(cv2.GaussianBlur(image, (5, 5), 0), cv2.COLOR_BGR2HSV)[:, :, 1]\nmask = cv2.threshold(saturation, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)[1]\ncontours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)\nleaf = max(contours, key=cv2.contourArea)\nprint(\"zones found:\", len(contours))\nprint(\"area of the leaf:\", cv2.contourArea(leaf))\nprint(\"box (x, y, width, height):\", cv2.boundingRect(leaf))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>zones found: 1\narea of the leaf: 18513.0\nbox (x, y, width, height): (28, 28, 185, 144)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>findContours</code> gives the line around each white zone. Here there is only one: the leaf.</li><li><code>contourArea</code> is its area in pixels: 18513.</li><li><code>boundingRect</code> gives the smallest box around it. It starts at (28, 28), and it is 185 wide and 144 high.</li></ul><p><code>max(..., key=cv2.contourArea)</code> takes the biggest zone. The small ones are noise.</p>"
}
],
"begin": "import cv2\nimport matplotlib.pyplot as plt\nimport numpy as np\n\nimage = cv2.imread(\"leaf.png\")\n\n# write your code here\n",
"solved": [
{
"h": "<p>Count the sick spots of <code>leaf.png</code> and give the part of the leaf that they cover.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What makes a spot different?</strong> It is brown or purple, not green. So: in the leaf, but not green.</li><li><strong>Two masks:</strong> the leaf (saturation), and the green pixels (hue).</li><li><strong>Spots = leaf AND NOT green.</strong></li><li><strong>Clean:</strong> the light line in the middle of the leaf and the border give small points. An \"open\" removes them.</li><li><strong>Count the contours</strong> that are big enough.</li></ol>"
}
],
"solution": [
{
"c": "# OpenCV, for the images\nimport cv2\n# to draw charts\nimport matplotlib.pyplot as plt\n# NumPy, for the arrays\nimport numpy as np\n\n# read the photo\nimage = cv2.imread(\"leaf.png\")\n# blur it to remove the noise, then go to HSV\nhsv = cv2.cvtColor(cv2.GaussianBlur(image, (5, 5), 0), cv2.COLOR_BGR2HSV)\n# the leaf has strong colors: Otsu finds the limit\nleaf = cv2.threshold(hsv[:, :, 1], 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)[1]\n# the pixels with a green color\ngreen = cv2.inRange(hsv, np.array([30, 0, 0]), np.array([95, 255, 255]))\n# in the leaf, but not green\nspots = cv2.bitwise_and(leaf, cv2.bitwise_not(green))\n# remove the very small points\nspots = cv2.morphologyEx(spots, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))\n# the line around each zone\ncontours, _ = cv2.findContours(spots, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)\n# count only the zones that are big enough\nprint(\"zones:\", len([c for c in contours if cv2.contourArea(c) > 50]))\n# sick pixels divided by leaf pixels\nprint(f\"sick part: {(spots > 0).sum() / (leaf > 0).sum():.1%}\")\n# draw the spots\nplt.imshow(spots, cmap=\"gray\")\n# show them\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>zones: 3\nsick part: 16.3%</pre><img src=\"assets/outputs/blur-mask-and-contours-solution.png\" width=\"607\" height=\"459\" alt=\"Blur, mask and contours\" loading=\"lazy\"></div></div>"
}
],
"starter": "import cv2\nimport numpy as np\n\ndef leaf_mask(image):\n    pass\n\ndef leaf_box(mask):\n    pass\n\n\nimage = cv2.cvtColor(cv2.imread(\"leaves/Apple_rust/001.png\"), cv2.COLOR_BGR2RGB)\nmask = leaf_mask(image)\nif mask is not None:\n    print(mask.shape, leaf_box(mask))\n",
"tests": "import numpy as np, cv2, leaf_maker as L\nrng = np.random.default_rng(11); worst = 1; allv = []\nfor k in range(24):\n    kind = sorted(L.COUNTS)[k % 4]; im, true, _ = L.leaf(kind, rng); keep = im.copy()\n    m = leaf_mask(im)\n    assert m is not None, \"leaf_mask returns nothing yet.\"\n    assert m.shape == (64, 64), f\"The mask should have the shape (64, 64), but it has {m.shape}.\"\n    assert m.dtype == np.uint8 and set(np.unique(m)) <= {0, 255}, \"The mask should be uint8, with only the values 0 and 255.\"\n    assert (im == keep).all(), \"You changed the photo that you received.\"\n    v = ((m > 0) & true).sum() / ((m > 0) | true).sum(); allv.append(v)\nassert np.mean(allv) > .8, f\"Your masks do not match the leaves well: the common part is {np.mean(allv):.0%} on average. The goal is 80%. Use the saturation and Otsu, and check that the leaf is white and the background black.\"\nassert min(allv) > .55, f\"One of the 24 masks is very wrong (common part {min(allv):.0%}). Blur first, and let Otsu find the limit.\"\nt = np.zeros((64, 64, 3), np.uint8) + 150; cv2.circle(t, (36, 30), 18, (30, 160, 40), -1); cv2.circle(t, (5, 58), 3, (30, 160, 40), -1)\nm = leaf_mask(t)\nassert m[30, 36] == 255 and m[58, 5] == 0, \"Keep only the biggest zone. Here a small green point in the corner is still white.\"\nb = np.zeros((50, 60), np.uint8); b[10:30, 20:55] = 255; b[40:43, 2:5] = 255\nr = leaf_box(b)\nassert r is not None, \"leaf_box returns nothing yet.\"\nassert tuple(int(v) for v in r) == (20, 10, 35, 20), f\"For this mask, the box should be (20, 10, 35, 20), but you have {tuple(r)}. Take the biggest zone, and return x, y, width, height.\"\nassert leaf_box(np.zeros((9, 9), np.uint8)) is None, \"For an empty mask, return None. max() of an empty list is an error.\"\n",
"practice": [
{
"h": "<p>The photos in <code>leaves/</code> have 64 × 64 pixels, with a leaf on a gray background and a small shadow.</p><ol><li><code>leaf_mask(image)</code> receives an RGB photo and returns a mask (<code>uint8</code>, 0 or 255) with the same height and width. Keep <strong>only the biggest zone</strong>.</li><li><code>leaf_box(mask)</code> returns <code>(x, y, width, height)</code> of the biggest white zone, or <code>None</code> if the mask is empty.</li></ol><p>The spots are a part of the leaf, so they must be white too.</p>"
}
],
"hints": [
"The first lines of <code>leaf_mask</code> are in the course: blur, HSV, saturation, Otsu.",
"For the biggest zone: find the contours, take the biggest, make a mask of zeros, then <code>cv2.drawContours(new, [biggest], -1, 255, -1)</code>. The last −1 means \"full\".",
"<code>cv2.boundingRect(contour)</code> gives the four numbers."
],
"quiz": [
{
"q": "Why do you blur a photo before you make a mask?",
"right": "to remove the small noise",
"wrong": [
"to make the colors stronger",
"to make the photo smaller"
],
"see": 0,
"why": "But with a size that is too big, the small spots disappear too."
},
{
"q": "What does Otsu do?",
"right": "it finds a good limit for each photo",
"wrong": [
"it draws the contour",
"it changes the colors"
],
"see": 1,
"why": "So you do not write a number that works for only one photo."
},
{
"q": "There are small black holes in the white leaf of your mask. What do you use?",
"right": "close",
"wrong": [
"open",
"blur with size 4"
],
"see": 3,
"why": "Open removes small white points. Close fills small black holes."
}
],
"summary": [
{
"h": "<p>A mask is white where the object is, and black everywhere else. It separates the leaf from the background.</p><h3>What to remember</h3><ul><li>Blur first, to remove the small noise.</li><li>Otsu finds a good limit for each photo.</li><li>Open removes small white points, and close fills small black holes.</li><li>A contour is the line around a white zone. It gives the size and the position.</li></ul>"
}
]
},
"Leaffliction::Images::Image as a tensor": {
"level": 2,
"overview": [
{
"h": "<p>OpenCV and PyTorch do not put the numbers in the same order. For OpenCV, an image is (height, width, <strong>channels</strong>). For PyTorch, it is (<strong>channels</strong>, height, width).</p><p>A batch has one more axis at the beginning: (<strong>batch</strong>, channels, height, width). You will see it written N, C, H, W.</p>"
}
],
"course": [
{
"h": "<h3>permute changes the order of the axes</h3><p><strong>Example 1: from a photo to a tensor</strong></p>"
},
{
"c": "import cv2\nimport torch\n\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\nx = torch.from_numpy(image)\nprint(x.shape, x.dtype)\nx = x.permute(2, 0, 1)\nprint(x.shape)\nx = x.float() / 255\nprint(x.dtype, x.max().item() <= 1)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>torch.Size([192, 256, 3]) torch.uint8\ntorch.Size([3, 192, 256])\ntorch.float32 True</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>OpenCV gives (height, width, channels). PyTorch wants the channels first.</li><li><code>permute(2, 0, 1)</code> changes (192, 256, 3) into (3, 192, 256).</li><li><code>.float() / 255</code> gives decimals from 0 to 1. The last True says that nothing is over 1.</li></ul><p>Read <code>permute(2, 0, 1)</code> like this: \"the new first axis is the old axis 2, then the old 0, then the old 1\".</p><h3>Never use reshape for this</h3><p><code>reshape</code> can give the right shape, but it does <strong>not</strong> move the axes. It reads all the numbers in a row and cuts them again. The image is destroyed, and there is no error:</p><p><strong>Example 2: permute and reshape are different</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\nimport torch\n\nimage = torch.from_numpy(cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB))\nheight, width, channels = image.shape\ngood = image.permute(2, 0, 1)\nbad = image.reshape(channels, height, width)\nprint(\"the same shape:\", good.shape == bad.shape)\nfigure, axes = plt.subplots(1, 2, figsize=(9, 3.4))\naxes[0].imshow(good[0], cmap=\"gray\"); axes[0].set_title(\"permute: the red channel\")\naxes[1].imshow(bad[0], cmap=\"gray\"); axes[1].set_title(\"reshape: destroyed\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>the same shape: True</pre><img src=\"assets/outputs/image-as-a-tensor-2.png\" width=\"836\" height=\"332\" alt=\"permute and reshape are different\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The two results have the same shape, so a test of the shape finds nothing.</li><li>On the left, <code>permute</code> moved the axes: you see the leaf.</li><li>On the right, <code>reshape</code> only cut the numbers in another way: the picture is destroyed.</li></ul><p>The network trains with these destroyed images too, but it learns almost nothing. So always look at one image after your preparation.</p><h3>Make a batch</h3><ul><li>many images: <code>torch.stack([x1, x2, x3])</code> gives (3, C, H, W)</li><li>only one image: <code>x.unsqueeze(0)</code> gives (1, C, H, W)</li></ul><p>The model always wants a batch, even for one photo.</p><h3>Back to an image</h3><p>To show a tensor with matplotlib, do the way back: <code>x.permute(1, 2, 0)</code>.</p>"
}
],
"begin": "import glob\n\nimport cv2\nimport torch\n\nfolders = sorted(glob.glob(\"leaves/*\"))\nprint(folders)\n\n# write your code here\n",
"solved": [
{
"h": "<p>Take the first photo of each class and make one batch, ready for a network.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Read each photo</strong> and convert it to RGB.</li><li><strong>For each one:</strong> tensor, <code>permute</code>, float, divide by 255.</li><li><strong><code>torch.stack</code></strong> makes the batch. All the photos must have the same size.</li><li><strong>Check:</strong> the shape, the type, the minimum and the maximum.</li></ol>"
}
],
"solution": [
{
"c": "# to find files by their name\nimport glob\n\n# OpenCV, for the images\nimport cv2\n# PyTorch, for the tensors and the networks\nimport torch\n\n# the photos go here\ntensors = []\n# take each folder, so each class\nfor folder in sorted(glob.glob(\"leaves/*\")):\n    # the first photo, in RGB\n    image = cv2.cvtColor(cv2.imread(f\"{folder}/001.png\"), cv2.COLOR_BGR2RGB)\n    # channels first, then numbers from 0 to 1\n    tensors.append(torch.from_numpy(image).permute(2, 0, 1).float() / 255)\n# put them together, with one new axis at the front\nbatch = torch.stack(tensors)\n# (photos, 3, height, width)\nprint(batch.shape, batch.dtype)\n# check the values\nprint(f\"from {batch.min().item():.2f} to {batch.max().item():.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>torch.Size([4, 3, 64, 64]) torch.float32\nfrom 0.09 to 1.00</pre></div></div>"
}
],
"starter": "import numpy as np\nimport torch\n\ndef to_tensor(image):\n    pass\n\ndef to_image(tensor):\n    pass\n\ndef to_batch(images):\n    pass\n\n\nimage = np.zeros((4, 6, 3), dtype=np.uint8)\nimage[0, 5] = (255, 0, 0)\nprint(to_tensor(image))\n",
"tests": "import numpy as np, torch\nim = np.random.default_rng(0).integers(0, 256, (5, 7, 3)).astype(np.uint8); keep = im.copy()\nt = to_tensor(im)\nassert t is not None, \"to_tensor returns nothing yet.\"\nassert isinstance(t, torch.Tensor), \"to_tensor should return a tensor.\"\nassert t.shape == (3, 5, 7), f\"The shape should be (3, 5, 7): channels, height, width. You have {tuple(t.shape)}.\"\nassert t.dtype == torch.float32, f\"The tensor should be float32, but it is {t.dtype}.\"\na = t.numpy()\nassert a.max() <= 1, \"The values should go from 0 to 1. Divide by 255.\"\nassert np.allclose(a[1], im[:, :, 1] / 255, atol=1e-5), \"The shape is right, but the pixels are mixed. Use permute, not reshape.\"\nb = to_image(t)\nassert b is not None, \"to_image returns nothing yet.\"\nassert isinstance(b, np.ndarray) and b.dtype == np.uint8, \"to_image should return a NumPy array of type uint8.\"\nassert b.shape == (5, 7, 3), f\"to_image should give (5, 7, 3), but it gives {b.shape}.\"\nassert (b == im).all(), \"After to_tensor and to_image, the image should be exactly the same. Round before you convert to uint8.\"\no = to_image(torch.full((3, 2, 2), 1.4))\nassert (o == 255).all(), \"A value bigger than 1 should become 255. Use clip.\"\nassert (to_image(torch.full((3, 2, 2), -.3)) == 0).all(), \"A negative value should become 0.\"\nn = to_batch([im, im // 2])\nassert n is not None and n.shape == (2, 3, 5, 7), \"to_batch should give the shape (N, 3, H, W).\"\nassert np.allclose(n[1].numpy(), to_tensor(im // 2).numpy()), \"The second image of the batch is wrong.\"\nassert (im == keep).all(), \"You changed the image that you received.\"\n",
"practice": [
{
"h": "<ol><li><code>to_tensor(image)</code>: from a <code>uint8</code> RGB image (H, W, 3) to a <code>float32</code> tensor (3, H, W), from 0 to 1.</li><li><code>to_image(tensor)</code>: the way back. It returns a <code>uint8</code> NumPy image (H, W, 3). Round the values, and cut what is outside 0 to 255.</li><li><code>to_batch(images)</code>: from a list of images to one tensor (N, 3, H, W).</li></ol>"
}
],
"hints": [
"<code>torch.from_numpy(image).permute(2, 0, 1).float() / 255</code>.",
"For the way back: <code>tensor.permute(1, 2, 0).numpy() * 255</code>, then <code>np.clip</code>, <code>.round()</code> and <code>.astype(np.uint8)</code>.",
"<code>torch.stack([to_tensor(i) for i in images])</code>."
],
"quiz": [
{
"q": "Which order does PyTorch want for a batch?",
"right": "batch, channels, height, width",
"wrong": [
"batch, height, width, channels",
"height, width, channels, batch"
],
"see": 0,
"why": "You will see it written N, C, H, W."
},
{
"q": "Why is <code>reshape</code> wrong to move the channels first?",
"right": "the shape is right, but the image is destroyed",
"wrong": [
"it gives an error",
"it is too slow"
],
"see": 1,
"why": "<code>permute(2, 0, 1)</code> really moves the axes."
},
{
"q": "You have one photo with the shape (3, 32, 32). What does the model want?",
"right": "(1, 3, 32, 32)",
"wrong": [
"(3, 32, 32)",
"(32, 32, 3)"
],
"see": 2,
"why": "The model always wants a batch: use <code>unsqueeze(0)</code>."
}
],
"summary": [
{
"h": "<p>PyTorch wants the channels first. So you must move the axes before you give an image to the network.</p><h3>What to remember</h3><ul><li>OpenCV: (height, width, channels). PyTorch: (channels, height, width). A batch: (N, C, H, W).</li><li>Use <code>permute(2, 0, 1)</code>. Never <code>reshape</code>: it destroys the image.</li><li>For only one photo, add the batch axis with <code>unsqueeze(0)</code>.</li></ul>"
}
]
},
"Leaffliction::Convolutional networks::Convolution and filters": {
"level": 3,
"overview": [
{
"h": "<p>A <strong>convolution</strong> moves a small table of weights over the image. At each place, it multiplies the weights with the pixels under it, and adds. The small table is called a <strong>filter</strong>, or a kernel.</p><p>It is a neuron that looks at a small zone, and uses the same weights everywhere.</p>"
}
],
"course": [
{
"h": "<h3>Why not a normal layer?</h3><p>A photo of 224 × 224 with 3 colors has 150,528 numbers. One Linear layer with 100 neurons would need <strong>15 million weights</strong>. And a spot on the left would have other weights than the same spot on the right: the network must learn each position again.</p><p>A filter of 3 × 3 has 9 weights per channel, and it finds the spot everywhere.</p><h3>One step by hand</h3><p>Put the filter on a zone of the same size, multiply each pair, and add:</p><p><strong>Example 1: a filter by hand</strong></p>"
},
{
"c": "import numpy as np\n\nzone = np.array([[10, 10, 90],\n                 [10, 10, 90],\n                 [10, 10, 90]])\nkernel = np.array([[-1, 0, 1],\n                   [-1, 0, 1],\n                   [-1, 0, 1]])\nprint(\"on a border:\", (zone * kernel).sum())\nprint(\"on a flat zone:\", (np.full((3, 3), 50) * kernel).sum())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>on a border: 240\non a flat zone: 0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>On the border, each row gives 10 × (-1) + 10 × 0 + 90 × 1 = 80. Three rows give 240.</li><li><code>np.full((3, 3), 50)</code> is a zone where everything is 50. Each row gives -50 + 50 = 0.</li></ul><p>This filter calculates \"right minus left\". On a flat zone the result is 0. On a vertical border it is big. So it is a detector of vertical borders.</p><h3>On a real photo</h3><p><strong>Example 2: three filters on the leaf</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\nimport numpy as np\n\ngray = cv2.imread(\"leaf.png\", cv2.IMREAD_GRAYSCALE).astype(np.float32)\nkernels = {\n    \"vertical borders\": np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]], np.float32),\n    \"horizontal borders\": np.array([[-1, -1, -1], [0, 0, 0], [1, 1, 1]], np.float32),\n    \"blur\": np.full((3, 3), 1 / 9, np.float32),\n}\nfigure, axes = plt.subplots(1, 3, figsize=(12, 3.2))\nfor ax, (name, kernel) in zip(axes, kernels.items()):\n    result = cv2.filter2D(gray, -1, kernel)\n    ax.imshow(np.abs(result), cmap=\"gray\")\n    ax.set_title(name)\n    ax.axis(\"off\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/convolution-and-filters-2.png\" width=\"1044\" height=\"270\" alt=\"three filters on the leaf\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>filter2D</code> moves the filter over the full photo. <code>-1</code> means: keep the same type of numbers.</li><li><code>np.abs</code> removes the minus, because a border can go from light to dark or from dark to light.</li><li>In the blur, each of the 9 pixels counts for 1/9: it is a mean.</li></ul><h3>In a network, nobody writes the filters</h3><p>The numbers of the filters are <strong>weights</strong>. They start at random, and gradient descent finds them, exactly like the weights of a Linear layer. The first layers usually find borders and colors. The next layers find corners, circles, and parts of objects.</p><h3>In PyTorch</h3><p><strong>Example 3: a layer of filters</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\nlayer = nn.Conv2d(in_channels=3, out_channels=8, kernel_size=3)\nx = torch.rand(1, 3, 32, 32)\nprint(layer(x).shape)\nprint(\"weights:\", layer.weight.shape, \"bias:\", layer.bias.shape)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>torch.Size([1, 8, 30, 30])\nweights: torch.Size([8, 3, 3, 3]) bias: torch.Size([8])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>3 channels go in, and 8 filters give 8 channels.</li><li>The weights are (8, 3, 3, 3): 8 filters, each one with 3 channels of 3 × 3.</li><li>There is one bias for each filter: 8.</li></ul><p>The result has 8 channels, one for each filter. It has 30 × 30 pixels and not 32 × 32, because the filter cannot go out of the image. The next lesson explains this.</p><h3>See it move</h3><p>A filter works in the same way on a simple row of numbers. This one calculates \"right minus left\", with only 2 weights:</p><p><strong>Example 4: a filter on a row of numbers</strong></p>"
},
{
"c": "import numpy as np\n\nrow = np.array([0, 0, 5, 5, 0])\nkernel = np.array([-1, 1])\nfor i in range(len(row) - 1):\n    zone = row[i:i + 2]\n    print(\"place\", i, zone, \"->\", (zone * kernel).sum())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>place 0 [0 0] -&gt; 0\nplace 1 [0 5] -&gt; 5\nplace 2 [5 5] -&gt; 0\nplace 3 [5 0] -&gt; -5</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>row[i:i + 2]</code> takes two neighbours.</li><li>At place 1, we have 0 and 5: 0 × (-1) + 5 × 1 = 5. The light goes up.</li><li>At place 3, we have 5 and 0: -5. The light goes down.</li></ul><p>The result is 0 where nothing changes, 5 where the light starts, and −5 where it stops. The same two weights worked at every place.</p><h3>When do you use it?</h3><div class=\"scroll\"><table><tr><th>Data</th><th>Convolution?</th><th>Why</th></tr><tr><td>photos, medical images, video</td><td>yes</td><td>near pixels belong together, and the object can be anywhere</td></tr><tr><td>sound</td><td>yes</td><td>the same sound can come at each moment</td></tr><tr><td>a table with age, price, km</td><td>no</td><td>the order of the columns means nothing, so \"near\" has no sense</td></tr><tr><td>text</td><td>rarely today</td><td>attention does it better (step 5)</td></tr></table></div><p>The rule: use it when <strong>neighbours matter</strong>, and when the same pattern can appear in different places.</p>"
}
],
"begin": "import torch\nimport torch.nn.functional as F\n\nimage = torch.tensor([[1., 2, 0], [0, 1, 3], [2, 1, 1]])\nkernel = torch.tensor([[1., 0], [0, 1]])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Calculate by hand the convolution of this image with this filter. Then check with code.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>image:   1 2 0        filter:   1 0\n         0 1 3                  0 1\n         2 1 1</pre></div></div>"
}
],
"plan": [
{
"h": "<ol><li><strong>How many places?</strong> The filter has 2 × 2 and the image 3 × 3: it can take 2 positions in each direction. The result is 2 × 2.</li><li><strong>Top left:</strong> the zone is 1 2 / 0 1. The filter keeps the first and the last: 1 + 1 = 2.</li><li><strong>Top right:</strong> the zone is 2 0 / 1 3, so 2 + 3 = 5.</li><li><strong>Bottom left:</strong> 0 1 / 2 1, so 0 + 1 = 1. <strong>Bottom right:</strong> 1 3 / 1 1, so 1 + 1 = 2.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\nimport torch.nn.functional as F\n\n# the image\nimage = torch.tensor([[1., 2, 0], [0, 1, 3], [2, 1, 1]])\n# the filter\nkernel = torch.tensor([[1., 0], [0, 1]])\n# conv2d wants (batch, channels, height, width), so add two axes of size 1\n# put the filter on each place, multiply and add\nprint(F.conv2d(image.reshape(1, 1, 3, 3), kernel.reshape(1, 1, 2, 2)).reshape(2, 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>tensor([[2., 5.],\n        [1., 2.]])</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef convolve(image, kernel):\n    pass\n\ndef border_strength(image):\n    pass\n\n\nimage = np.array([[1, 2, 0], [0, 1, 3], [2, 1, 1]])\nkernel = np.array([[1, 0], [0, 1]])\nprint(convolve(image, kernel))\n",
"tests": "import numpy as np, re\nassert not re.search(r\"filter2D|conv2d|Conv2d|convolve2d|scipy\", code), \"Write the convolution yourself, without a library function.\"\nr = convolve(np.array([[1, 2, 0], [0, 1, 3], [2, 1, 1]]), np.array([[1, 0], [0, 1]]))\nassert r is not None, \"convolve returns nothing yet.\"\nr = np.asarray(r)\nassert r.shape == (2, 2), f\"A 2 x 2 filter has 2 x 2 places on a 3 x 3 image, but your result has the shape {r.shape}.\"\nassert np.allclose(r, [[2, 5], [1, 2]]), f\"The result should be [[2, 5], [1, 2]], but you have {r.tolist()}.\"\ng = np.random.default_rng(0); a, k = g.random((7, 9)), g.random((3, 2))\nwant = np.array([[sum(a[i + m, j + n] * k[m, n] for m in range(3) for n in range(2)) for j in range(8)] for i in range(5)])\nr = np.asarray(convolve(a, k))\nassert r.shape == (5, 8), f\"For an image (7, 9) and a filter (3, 2), the shape should be (5, 8), but it is {r.shape}. Height and width can be different.\"\nassert np.allclose(r, want), \"The shape is right, but the values are wrong. Do not turn the filter around, and do not round to int.\"\ns = np.zeros((6, 8)); s[:, 4:] = 10\nb = border_strength(s)\nassert b is not None, \"border_strength returns nothing yet.\"\nassert np.shape(b) == (4, 6), f\"With 3 x 3 filters, the result should be (4, 6), but it is {np.shape(b)}.\"\nassert np.allclose(b[:, 2:4], 30) and np.allclose(b[:, [0, 1, 4, 5]], 0), \"On a vertical border from 0 to 10, the strength should be 30, and 0 on the flat zones.\"\nassert np.allclose(border_strength(s.T), np.asarray(b).T), \"border_strength should find horizontal borders in the same way.\"\nv = np.asarray(convolve(a, np.array([[-1, 0, 1]] * 3))); h = np.asarray(convolve(a, np.array([[-1, -1, -1], [0, 0, 0], [1, 1, 1]])))\nassert np.allclose(border_strength(a), np.sqrt(v ** 2 + h ** 2)), \"Use sqrt(v² + h²).\"\n",
"practice": [
{
"h": "<ol><li><code>convolve(image, kernel)</code>: the convolution of a 2D array with a 2D filter, without border and with a step of 1. The filter can have any size, and it is not always a square. Do not use a library function for the convolution.</li><li><code>border_strength(image)</code>: for each place, use the two 3 × 3 filters of the course (vertical and horizontal borders), and return <code>sqrt(v² + h²)</code>.</li></ol>"
}
],
"hints": [
"The result has <code>H - h + 1</code> rows and <code>W - w + 1</code> columns.",
"Two loops, for the row i and the column j: <code>(image[i:i + h, j:j + w] * kernel).sum()</code>.",
"Start with <code>np.zeros((rows, columns))</code>: its type is float, so nothing is rounded."
],
"quiz": [
{
"q": "What is the advantage of a filter over a normal layer?",
"right": "few weights, and it finds the spot everywhere",
"wrong": [
"it sees the full photo at once",
"it has no weights"
],
"see": 0,
"why": "The same small table is used at each place."
},
{
"q": "How do you compute one step of a convolution?",
"right": "multiply each pair, then add everything",
"wrong": [
"take the biggest pixel",
"take the mean of the zone"
],
"see": 1,
"why": "The result is one number for this place."
},
{
"q": "Who chooses the numbers in the filters?",
"right": "gradient descent, from random numbers",
"wrong": [
"you, before the training",
"OpenCV"
],
"see": 3,
"why": "The first layers usually find borders and colors."
}
],
"summary": [
{
"h": "<p>A small table of weights, the filter, moves over the image. At each place, it says how well the zone matches.</p><h3>What to remember</h3><ul><li>One step: multiply the weights with the pixels under them, and add everything.</li><li>The same weights are used everywhere, so there are few of them, and they find a spot at any place.</li><li>You do not choose the numbers of the filters. Gradient descent finds them.</li></ul>"
}
]
},
"Leaffliction::Convolutional networks::Stride and padding": {
"level": 1,
"overview": [
{
"h": "<p>Two settings decide the size of the result:</p><ul><li><strong>padding</strong>: how many zeros you add around the image before the convolution</li><li><strong>stride</strong>: how many pixels the filter moves at each step</li></ul>"
}
],
"course": [
{
"h": "<h3>The problem without padding</h3><p>A 3 × 3 filter has no place on the last column: it would go out. So each layer removes 2 rows and 2 columns. After 10 layers, 20 are gone. The pixels near the border are also used less than the others.</p><p>With <code>padding=1</code>, you add one line of zeros on each side. For a 3 × 3 filter, the size stays the same.</p><p><strong>Example: three ways to move the filter</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\nx = torch.rand(1, 3, 32, 32)\nfor padding, stride in [(0, 1), (1, 1), (1, 2)]:\n    layer = nn.Conv2d(3, 8, kernel_size=3, stride=stride, padding=padding)\n    print(f\"padding {padding}, stride {stride}:\", tuple(layer(x).shape))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>padding 0, stride 1: (1, 8, 30, 30)\npadding 1, stride 1: (1, 8, 32, 32)\npadding 1, stride 2: (1, 8, 16, 16)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>No padding: the filter cannot go out, so 32 becomes 30.</li><li><code>padding=1</code> adds a line of zeros around the image, so the size stays 32.</li><li><code>stride=2</code> moves by 2 pixels, so the size is cut in half: 16.</li></ul><h3>Stride: go faster</h3><p>With <code>stride=2</code>, the filter jumps 2 pixels. The result is 2 times smaller in each direction, so the next layers have 4 times less work.</p><h3>The formula</h3><p>For one direction: <code>output = (n + 2 × padding − kernel) // stride + 1</code></p><p><code>//</code> cuts the decimals. When the last step does not fit, it is lost.</p><div class=\"scroll\"><table><tr><th>n</th><th>kernel</th><th>padding</th><th>stride</th><th>output</th></tr><tr><td>32</td><td>3</td><td>0</td><td>1</td><td>30</td></tr><tr><td>32</td><td>3</td><td>1</td><td>1</td><td>32</td></tr><tr><td>32</td><td>3</td><td>1</td><td>2</td><td>16</td></tr><tr><td>224</td><td>7</td><td>3</td><td>2</td><td>112</td></tr></table></div><p>The last line is the first layer of ResNet.</p><h3>To keep the size</h3><p>With a stride of 1 and an odd filter, use <code>padding = kernel // 2</code>: 1 for a 3 × 3 filter, 2 for 5 × 5. This is one reason why the filters almost always have an odd size.</p>"
}
],
"begin": "import torch\nfrom torch import nn\n\nx = torch.rand(1, 1, 64, 64)\n\n# write your code here\n",
"solved": [
{
"h": "<p>An image of 64 × 64 goes through three layers: a 5 × 5 filter with padding 2 and stride 1, then 3 × 3 with padding 1 and stride 2, then 3 × 3 without padding and stride 1. What is the size at the end?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Layer 1:</strong> (64 + 4 − 5) // 1 + 1 = 64. The size stays.</li><li><strong>Layer 2:</strong> (64 + 2 − 3) // 2 + 1 = 63 // 2 + 1 = 31 + 1 = 32.</li><li><strong>Layer 3:</strong> (32 + 0 − 3) // 1 + 1 = 30.</li><li><strong>Check with PyTorch.</strong> A wrong size is the most common error when you build a network.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\n\n# 1 photo, 1 channel, 64 × 64\nx = torch.rand(1, 1, 64, 64)\n# the three layers\nfor layer in [nn.Conv2d(1, 1, 5, padding=2), nn.Conv2d(1, 1, 3, padding=1, stride=2), nn.Conv2d(1, 1, 3)]:\n    # go through the layer\n    x = layer(x)\n    # look at the size: 64, then 32, then 30\n    print(tuple(x.shape))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(1, 1, 64, 64)\n(1, 1, 32, 32)\n(1, 1, 30, 30)</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef output_size(n, kernel, stride=1, padding=0):\n    pass\n\ndef same_padding(kernel):\n    pass\n\ndef convolve(image, kernel, stride=1, padding=0):\n    pass\n\n\nprint(output_size(32, 3), output_size(32, 3, stride=2, padding=1))\nprint(convolve(np.ones((4, 4)), np.ones((3, 3)), padding=1))\n",
"tests": "import numpy as np, re, torch, torch.nn.functional as F\nr = output_size(32, 3)\nassert r is not None, \"output_size returns nothing yet.\"\nassert isinstance(r, (int, np.integer)), \"output_size should return an int. Use // and not /.\"\nfor a, w in (((32, 3), 30), ((32, 3, 1, 1), 32), ((32, 3, 2, 1), 16), ((224, 7, 2, 3), 112), ((7, 3, 3, 0), 2), ((3, 3), 1)):\n    assert output_size(*a) == w, f\"output_size{a} should be {w}, but it is {output_size(*a)}.\"\ntry: output_size(2, 5)\nexcept ValueError: pass\nelse: raise AssertionError(\"A 5 x 5 filter does not fit on 2 pixels: raise a ValueError.\")\nassert output_size(3, 5, 1, 1) == 1, \"With the padding, a filter of 5 fits on 3 + 2 pixels.\"\nassert [same_padding(k) for k in (1, 3, 5, 7)] == [0, 1, 2, 3], \"same_padding should give 0, 1, 2, 3 for the filters 1, 3, 5, 7.\"\nassert not re.search(r\"filter2D|conv2d|Conv2d|scipy\", code), \"Write the convolution yourself, without a library function.\"\ng = np.random.default_rng(1); a, k = g.random((8, 11)), g.random((3, 3)); keep = a.copy()\nfor s, p in ((1, 0), (1, 1), (2, 0), (2, 1), (3, 2)):\n    want = F.conv2d(torch.tensor(a)[None, None], torch.tensor(k)[None, None], stride=s, padding=p)[0, 0].numpy()\n    r = convolve(a, k, s, p)\n    assert r is not None, \"convolve returns nothing yet.\"\n    assert np.shape(r) == want.shape, f\"With stride {s} and padding {p}, the shape should be {want.shape}, but it is {np.shape(r)}.\"\n    assert np.allclose(r, want), f\"With stride {s} and padding {p}, the values are wrong.\"\nassert (a == keep).all(), \"You changed the image that you received.\"\n",
"practice": [
{
"h": "<ol><li><code>output_size(n, kernel, stride=1, padding=0)</code> returns the size for one direction. If the filter is bigger than the image with its border, raise a <code>ValueError</code>.</li><li><code>same_padding(kernel)</code> returns the padding that keeps the size, for an odd filter and a stride of 1.</li><li><code>convolve(image, kernel, stride=1, padding=0)</code>: the convolution of the last lesson, now with a stride and a border of zeros. No library function for the convolution.</li></ol>"
}
],
"hints": [
"The formula is <code>(n + 2 * padding - kernel) // stride + 1</code>.",
"<code>np.pad(image, padding)</code> adds zeros around a 2D array.",
"In the loops, the zone starts at <code>i * stride</code> and <code>j * stride</code>."
],
"quiz": [
{
"q": "The image is 32 wide, the kernel is 3, the padding is 1 and the stride is 1. How wide is the output?",
"right": "32",
"wrong": [
"30",
"16"
],
"see": 2,
"why": "(32 + 2 − 3) // 1 + 1 = 32."
},
{
"q": "What does a stride of 2 do?",
"right": "the result is 2 times smaller in each direction",
"wrong": [
"the result has 2 times more channels",
"the filter becomes 2 times bigger"
],
"see": 1,
"why": "The filter jumps 2 pixels at each step."
},
{
"q": "Why do we add zeros around the image?",
"right": "so that the size stays, and the border is used too",
"wrong": [
"to make the image darker",
"to have more channels"
],
"see": 0,
"why": "Without padding, each 3 × 3 filter removes 2 rows and 2 columns."
}
],
"summary": [
{
"h": "<p>Padding adds zeros around the image. Stride is how far the filter moves at each step. Together they decide the size of the result.</p><h3>What to remember</h3><ul><li>Output = <code>(size + 2 × padding − kernel) // stride + 1</code>.</li><li>Kernel 3 with padding 1 and stride 1 keeps the size.</li><li>Stride 2 makes the image 2 times smaller in each direction.</li></ul>"
}
]
},
"Leaffliction::Convolutional networks::Feature maps": {
"level": 2,
"overview": [
{
"h": "<p>One filter finds one thing. A layer has <strong>many filters</strong>, and each one gives its own image: a <strong>feature map</strong>. It is light at the places where the filter found something.</p><p>The feature maps of one layer are the channels of the next layer.</p>"
}
],
"course": [
{
"h": "<h3>A filter looks at all the channels</h3><p>The input has 3 channels (red, green, blue), so one filter is not 3 × 3 but <strong>3 × 3 × 3</strong>. It adds the results of the three channels, then the bias. One filter gives one map.</p><p><strong>Example 1: one map for each filter</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\nlayer = nn.Conv2d(3, 16, kernel_size=3, padding=1)\nprint(\"weights:\", tuple(layer.weight.shape), \"= (filters, input channels, height, width)\")\nprint(\"maps:   \", tuple(layer(torch.rand(1, 3, 32, 32)).shape))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>weights: (16, 3, 3, 3) = (filters, input channels, height, width)\nmaps:    (1, 16, 32, 32)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We ask for 16 filters, so 16 maps come out.</li><li>Each filter has 3 × 3 numbers for each of the 3 colors.</li><li>The size stays 32 × 32, because we use <code>padding=1</code>.</li></ul><h3>Count the parameters</h3><p><code>parameters = filters × (input channels × kernel × kernel + 1)</code></p><p>The + 1 is the bias. For the layer above: 16 × (3 × 9 + 1) = 448. This number does <strong>not</strong> depend on the size of the photo.</p><h3>Look at the maps of a trained network</h3><p><code>pretrained</code> is a small file of this page. It contains a network that already learned to recognize simple drawings.</p><p><strong>Example 2: what 8 filters see</strong></p>"
},
{
"c": "import matplotlib.pyplot as plt\nimport torch\nfrom leaf_tools import load_folder\nfrom pretrained import small_net\n\nX, y, names = load_folder(\"leaves\", 32)\nmodel = small_net().eval()\nphoto = X[y == 0][3]\nwith torch.no_grad():\n    maps = model.features[:3](photo.unsqueeze(0))[0]\nfigure, axes = plt.subplots(1, 9, figsize=(14, 2))\naxes[0].imshow(photo.permute(1, 2, 0))\naxes[0].set_title(\"photo\")\nfor i in range(8):\n    axes[i + 1].imshow(maps[i], cmap=\"gray\")\n    axes[i + 1].set_title(f\"map {i}\")\nfor ax in axes:\n    ax.axis(\"off\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/feature-maps-2.png\" width=\"1215\" height=\"157\" alt=\"what 8 filters see\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>X[y == 0][3]</code> is one photo of class 0.</li><li><code>model.features[:3]</code> runs only the first three layers of the network.</li><li><code>unsqueeze(0)</code> adds an axis for the batch: the model wants a group of photos, even for one. <code>[0]</code> takes it away again.</li><li>Each small picture is one map: white means that the filter found its form there.</li></ul><p>Some maps show the borders, others show one color. Some are almost empty for this photo.</p><h3>Deeper means bigger zones</h3><p>A pixel in the first maps comes from 3 × 3 pixels of the photo. A pixel in the second layer looks at 3 × 3 pixels of the first maps, so at <strong>5 × 5</strong> pixels of the photo. This zone is the <strong>receptive field</strong>. It grows with each layer, and even faster after a layer that makes the maps smaller.</p><p>This is why the first layers find borders, and the last layers can find a full spot.</p>"
}
],
"begin": "from torch import nn\n\n# write your code here\n",
"solved": [
{
"h": "<p>A network has <code>Conv2d(3, 16, 3)</code>, then <code>Conv2d(16, 32, 3)</code>, then <code>Conv2d(32, 64, 3)</code>. How many parameters does it have? Which layer has the most?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Layer 1:</strong> 16 × (3 × 9 + 1) = 448.</li><li><strong>Layer 2:</strong> 32 × (16 × 9 + 1) = 4640.</li><li><strong>Layer 3:</strong> 64 × (32 × 9 + 1) = 18,496.</li><li><strong>Total:</strong> 23,584. The last one has the most, because it has many channels on both sides.</li></ol>"
}
],
"solution": [
{
"c": "# the tools that we need\nfrom torch import nn\n\n# the three layers\nmodel = nn.Sequential(nn.Conv2d(3, 16, 3), nn.Conv2d(16, 32, 3), nn.Conv2d(32, 64, 3))\n# take each layer\nfor layer in model:\n    # inputs × outputs × 3 × 3, plus one bias for each output\n    print(sum(p.numel() for p in layer.parameters()))\n# the sum of all of them\nprint(\"total:\", sum(p.numel() for p in model.parameters()))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>448\n4640\n18496\ntotal: 23584</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef conv_layer(x, W, b):\n    pass\n\ndef count_parameters(inputs, filters, kernel):\n    pass\n\ndef receptive_field(layers):\n    pass\n\n\nrng = np.random.default_rng(0)\nprint(conv_layer(rng.random((3, 6, 6)), rng.random((4, 3, 3, 3)), np.zeros(4)))\nprint(count_parameters(3, 16, 3), receptive_field(2))\n",
"tests": "import numpy as np, re, torch, torch.nn.functional as F\nassert not re.search(r\"filter2D|conv2d|Conv2d|scipy\", code), \"Write the convolution yourself, without a library function.\"\ng = np.random.default_rng(2); x, W, b = g.normal(size=(3, 7, 9)), g.normal(size=(5, 3, 3, 3)), g.normal(size=5)\nr = conv_layer(x, W, b)\nassert r is not None, \"conv_layer returns nothing yet.\"\nassert np.shape(r) == (5, 5, 7), f\"5 filters on an image of 7 x 9 give the shape (5, 5, 7), but you have {np.shape(r)}.\"\nwant = F.conv2d(torch.tensor(x)[None], torch.tensor(W), torch.tensor(b))[0].numpy()\nnobias = want - b[:, None, None]\nassert not np.allclose(r, nobias), \"You forgot the bias.\"\nassert np.allclose(r, want), \"The values are wrong. For each filter: add the results of ALL the input channels, then add its bias.\"\nassert np.allclose(conv_layer(x[:1], W[:2, :1, :2, :2], b[:2]), F.conv2d(torch.tensor(x[:1])[None], torch.tensor(W[:2, :1, :2, :2]), torch.tensor(b[:2]))[0].numpy()), \"conv_layer should also work with other sizes: 1 channel, 2 filters of 2 x 2.\"\nassert count_parameters(3, 16, 3) == 448, f\"count_parameters(3, 16, 3) should be 448, but it is {count_parameters(3, 16, 3)}.\"\nassert count_parameters(32, 64, 5) == 64 * (32 * 25 + 1), \"count_parameters is wrong for other sizes.\"\nassert [receptive_field(n) for n in (1, 2, 3, 10)] == [3, 5, 7, 21], f\"After 1, 2, 3 and 10 layers, one pixel sees 3, 5, 7 and 21 pixels. You have {[receptive_field(n) for n in (1, 2, 3, 10)]}.\"\n",
"practice": [
{
"h": "<ol><li><code>conv_layer(x, W, b)</code>: a full convolution layer with NumPy, for one image. x has the shape (C, H, W), the weights (F, C, k, k) and the biases (F,). It returns (F, H − k + 1, W − k + 1). No padding, stride 1.</li><li><code>count_parameters(inputs, filters, kernel)</code>: with the bias.</li><li><code>receptive_field(layers)</code>: how many pixels of the photo, in one direction, does one pixel see after this number of 3 × 3 layers with a stride of 1?</li></ol>"
}
],
"hints": [
"Three loops: the filter f, the row i, the column j.",
"<code>(x[:, i:i + k, j:j + k] * W[f]).sum() + b[f]</code>: the sum adds the channels too.",
"Each new layer adds 2 pixels to the receptive field."
],
"quiz": [
{
"q": "A layer has 16 filters. How many feature maps does it give?",
"right": "16",
"wrong": [
"3",
"48"
],
"see": 0,
"why": "One filter gives one map, also when the input has 3 channels."
},
{
"q": "The photo becomes 2 times bigger. What happens to the number of weights of a convolution?",
"right": "nothing",
"wrong": [
"it is 4 times bigger",
"it is 2 times bigger"
],
"see": 1,
"why": "It depends on the filters and the channels, and not on the photo."
},
{
"q": "Why can the last layers find a full spot?",
"right": "each of their pixels looks at a big zone of the photo",
"wrong": [
"they have the biggest filters",
"they see the original photo"
],
"see": 3,
"why": "This zone is the receptive field. It grows with each layer."
}
],
"summary": [
{
"h": "<p>Each filter gives one image, the feature map. It shows where the filter found its pattern.</p><h3>What to remember</h3><ul><li>Number of filters = number of maps = channels of the next layer.</li><li>The number of weights does not depend on the size of the photo.</li><li>Deep layers see a bigger zone of the photo (the receptive field), so they find bigger things.</li></ul>"
}
]
},
"Leaffliction::Convolutional networks::Pooling": {
"level": 2,
"overview": [
{
"h": "<p><strong>Pooling</strong> makes the maps smaller. Max pooling cuts the map into small squares of 2 × 2 and keeps only the biggest number of each one.</p><p>The question changes from \"exactly where is the border?\" to \"is there a border in this zone?\".</p>"
}
],
"course": [
{
"h": "<h3>Max pooling</h3><p><strong>Example 1: make a map smaller</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\nx = torch.tensor([[1., 3, 2, 0], [4, 2, 1, 1], [0, 0, 5, 6], [1, 2, 7, 8]]).reshape(1, 1, 4, 4)\nprint(nn.MaxPool2d(2)(x))\nprint(nn.AvgPool2d(2)(x))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>tensor([[[[4., 2.],\n          [2., 8.]]]])\ntensor([[[[2.5000, 1.0000],\n          [0.7500, 6.5000]]]])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The 4 × 4 map is cut in four squares of 2 × 2.</li><li>The first square is 1, 3, 4, 2. Its maximum is 4, and its mean is 2.5.</li><li>So 16 numbers become 4.</li><li><strong>Max:</strong> the strongest signal of the zone. Used between the layers.</li><li><strong>Average:</strong> the mean of the zone.</li></ul><h3>Why do we use it?</h3><ol><li><strong>Less work:</strong> 4 times fewer numbers after each pooling.</li><li><strong>Bigger zones:</strong> the next 3 × 3 filter sees 2 times more of the photo.</li><li><strong>Small moves do not matter:</strong> if the spot moves by one pixel, the result is often the same.</li></ol><p>Pooling has <strong>no weights</strong>. It has nothing to learn. The number of channels does not change.</p><h3>Global average pooling</h3><p>At the end of the network, you can take the mean of each <strong>whole</strong> map. From (N, 32, 4, 4) you get (N, 32): one number per map.</p><p><strong>Example 2: from maps to one row</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\nx = torch.rand(8, 32, 4, 4)\nprint(\"flatten:       \", tuple(nn.Flatten()(x).shape))\nprint(\"global average:\", tuple(x.mean(dim=(2, 3)).shape))\nprint(\"with a layer:  \", tuple(nn.AdaptiveAvgPool2d(1)(x).shape))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>flatten:        (8, 512)\nglobal average: (8, 32)\nwith a layer:   (8, 32, 1, 1)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>Flatten</code> puts all the numbers of a photo in one row: 32 × 4 × 4 = 512.</li><li><code>mean(dim=(2, 3))</code> takes the mean of each map, so 32 numbers are left.</li><li><code>AdaptiveAvgPool2d(1)</code> does the same, but it keeps two axes of size 1.</li></ul><p>The advantage: the last Linear layer is small, and the network accepts photos of any size. With a flatten, the size of the photo is fixed.</p><h3>The gradient</h3><p>In the backward pass, only the pixel that was the maximum receives the gradient. The three others get 0, because changing them a little changes nothing.</p>"
}
],
"begin": "import torch\nfrom torch import nn\n\nx = torch.rand(1, 1, 32, 32)\n\n# write your code here\n",
"solved": [
{
"h": "<p>A map of 32 × 32 goes through a max pooling of 2, three times. What is the size? How many numbers stay from the start?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Each pooling divides</strong> the height and the width by 2: 32 → 16 → 8 → 4.</li><li><strong>Count:</strong> from 1024 numbers to 16. This is 64 times fewer.</li><li><strong>What if the size is odd?</strong> 5 // 2 = 2: the last row and the last column are lost.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\n\n# 1 photo, 1 channel, 32 × 32\nx = torch.rand(1, 1, 32, 32)\n# three times\nfor _ in range(3):\n    # keep the biggest of each 2 × 2 square\n    x = nn.MaxPool2d(2)(x)\n    # the size, and how many numbers stay\n    print(tuple(x.shape), x.numel(), \"numbers\")\n# with an odd size, the last row and column are lost\nprint(\"odd size:\", tuple(nn.MaxPool2d(2)(torch.rand(1, 1, 5, 5)).shape))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(1, 1, 16, 16) 256 numbers\n(1, 1, 8, 8) 64 numbers\n(1, 1, 4, 4) 16 numbers\nodd size: (1, 1, 2, 2)</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef max_pool(x, size=2):\n    pass\n\ndef global_average(x):\n    pass\n\ndef max_pool_backward(x, gradient):\n    pass\n\n\nx = np.array([[[1, 3, 2, 0], [4, 2, 1, 1], [0, 0, 5, 6], [1, 2, 7, 8]]])\nprint(max_pool(x))\nprint(global_average(x))\nprint(max_pool_backward(x, np.array([[[10, 20], [30, 40]]])))\n",
"tests": "import numpy as np\nx = np.array([[[1, 3, 2, 0], [4, 2, 1, 1], [0, 0, 5, 6], [1, 2, 7, 8.]]]); keep = x.copy()\nr = max_pool(x)\nassert r is not None, \"max_pool returns nothing yet.\"\nassert np.shape(r) == (1, 2, 2), f\"The shape should be (1, 2, 2), but it is {np.shape(r)}. The channels stay.\"\nassert np.allclose(r, [[[4, 2], [2, 8]]]), f\"The result should be [[4, 2], [2, 8]], but it is {np.asarray(r).tolist()}.\"\ng = np.random.default_rng(3); a = g.normal(size=(3, 7, 11))\nfor s in (2, 3):\n    h, w = 7 // s, 11 // s\n    want = np.array([[[a[c, i * s:i * s + s, j * s:j * s + s].max() for j in range(w)] for i in range(h)] for c in range(3)])\n    r = np.asarray(max_pool(a, s))\n    assert r.shape == want.shape, f\"For the shape (3, 7, 11) and the size {s}, the result should be {want.shape}, but it is {r.shape}. Drop what does not fill a square.\"\n    assert np.allclose(r, want), f\"max_pool is wrong with the size {s}.\"\nm = global_average(a)\nassert m is not None, \"global_average returns nothing yet.\"\nassert np.shape(m) == (3,), f\"global_average should return one number per channel: (3,). You have {np.shape(m)}.\"\nassert np.allclose(m, a.mean((1, 2))), \"global_average is wrong.\"\nb = max_pool_backward(x, np.array([[[10., 20], [30, 40]]]))\nassert b is not None, \"max_pool_backward returns nothing yet.\"\nassert np.shape(b) == x.shape, f\"The gradient should have the shape of x, {x.shape}, but it has {np.shape(b)}.\"\nassert np.allclose(b, [[[0, 0, 20, 0], [10, 0, 0, 0], [0, 0, 0, 0], [0, 30, 0, 40]]]), f\"The gradient is not at the places of the maxima. You have {np.asarray(b).tolist()}.\"\na = g.normal(size=(2, 4, 6)); G = g.normal(size=(2, 2, 3)); b = np.asarray(max_pool_backward(a, G))\nassert (np.count_nonzero(b) == 12) and np.allclose(b.sum(), G.sum()), \"Each square should have exactly one number that is not 0.\"\nassert (x == keep).all(), \"You changed x.\"\n",
"practice": [
{
"h": "<p>With NumPy only. x has the shape (channels, height, width).</p><ol><li><code>max_pool(x, size=2)</code>: squares of size × size, without overlap. If the last rows or columns do not fill a square, drop them.</li><li><code>global_average(x)</code>: one number per channel, with the shape (channels,).</li><li><code>max_pool_backward(x, gradient)</code> for a size of 2, with an even height and width. <code>gradient</code> has the shape of the result of the pooling. Return an array with the shape of x: the gradient at the place of each maximum, 0 everywhere else.</li></ol>"
}
],
"hints": [
"With <code>h, w = height // size, width // size</code>, cut x: <code>x[:, :h * size, :w * size]</code>.",
"<code>.reshape(c, h, size, w, size).max(axis=(2, 4))</code> does the pooling without a loop. Loops are fine too.",
"For the backward: in each square, <code>np.argmax(square)</code> gives the place in a flat list. <code>divmod(place, 2)</code> gives the row and the column."
],
"quiz": [
{
"q": "What does max pooling keep in each square of 2 × 2?",
"right": "the biggest number",
"wrong": [
"the mean",
"the first number"
],
"see": 0,
"why": "It is the strongest signal of the zone."
},
{
"q": "How many weights has a pooling layer?",
"right": "none",
"wrong": [
"4",
"one per channel"
],
"see": 1,
"why": "It has nothing to learn."
},
{
"q": "What does global average pooling give?",
"right": "one number per map",
"wrong": [
"one number per pixel",
"one map per photo"
],
"see": 2,
"why": "Then the network accepts photos of any size."
}
],
"summary": [
{
"h": "<p>Pooling makes the maps smaller. Max pooling keeps only the biggest number of each small square.</p><h3>What to remember</h3><ul><li>A 2 × 2 pooling divides the height and the width by 2.</li><li>It has no weights.</li><li>Global average pooling gives one number for each map, so the photo can have any size.</li></ul>"
}
]
},
"Leaffliction::Convolutional networks::CNN architecture": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>CNN</strong> (convolutional neural network) is a chain of blocks. Each block finds features, then makes the maps smaller. At the end, one or two Linear layers choose the class.</p><p>The photo becomes smaller and smaller, and the number of channels grows.</p>"
}
],
"course": [
{
"h": "<h3>The typical block</h3><p><code>Conv2d → BatchNorm2d → ReLU → MaxPool2d</code></p><p>The next lesson explains the batch norm. The other three you know already.</p><p><strong>Example 1: follow the size through the network</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\ndef block(inputs, outputs):\n    return nn.Sequential(\n        nn.Conv2d(inputs, outputs, 3, padding=1),\n        nn.BatchNorm2d(outputs),\n        nn.ReLU(),\n        nn.MaxPool2d(2),\n    )\n\nmodel = nn.Sequential(\n    block(3, 8),\n    block(8, 16),\n    block(16, 32),\n    nn.Flatten(),\n    nn.Linear(32 * 4 * 4, 4),\n)\nx = torch.rand(2, 3, 32, 32)\nfor layer in model:\n    x = layer(x)\n    print(f\"{type(layer).__name__:11} {tuple(x.shape)}\")\nprint(\"parameters:\", sum(p.numel() for p in model.parameters()))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Sequential  (2, 8, 16, 16)\nSequential  (2, 16, 8, 8)\nSequential  (2, 32, 4, 4)\nFlatten     (2, 512)\nLinear      (2, 4)\nparameters: 8196</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each block finds features, then <code>MaxPool2d(2)</code> cuts the size in half: 32, 16, 8, 4.</li><li>The number of channels grows: 3, 8, 16, 32.</li><li>At the end, 512 numbers go in the last layer, and 4 scores come out: one for each class.</li></ul><h3>Read the shapes</h3><ul><li>Each block divides the height and the width by 2: 32 → 16 → 8 → 4.</li><li>The channels go 3 → 8 → 16 → 32. We lose the exact position, but we know more about <strong>what</strong> is there.</li><li><code>32 * 4 * 4</code> = channels × height × width at the end. If you change the size of the photos, you must change this number.</li></ul><p>If the number is wrong, PyTorch says <code>mat1 and mat2 shapes cannot be multiplied (2x512 and 128x4)</code>. The first pair shows the right number: 512.</p><h3>No softmax at the end</h3><p>The model returns 4 raw scores. <code>CrossEntropyLoss</code> does the softmax itself, like in the last step.</p><h3>Does it work on the leaves?</h3><p><strong>Example 2: train it on the leaves</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\nfrom leaf_tools import accuracy, load_folder, split, train\n\ndef block(a, b):\n    return nn.Sequential(nn.Conv2d(a, b, 3, padding=1), nn.BatchNorm2d(b), nn.ReLU(), nn.MaxPool2d(2))\n\ntorch.manual_seed(1)\nX, y, names = load_folder(\"leaves\", 32)\ntraining, validation = split(y)\nmodel = nn.Sequential(block(3, 8), block(8, 16), block(16, 32), nn.Flatten(), nn.Linear(512, 4))\nlosses = train(model, X[training], y[training], epochs=15)\nprint(\"first and last loss:\", round(losses[0], 3), round(losses[-1], 3))\nprint(\"training accuracy:  \", round(accuracy(model, X[training], y[training]), 2))\nprint(\"validation accuracy:\", round(accuracy(model, X[validation], y[validation]), 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>first and last loss: 1.708 0.305\ntraining accuracy:   0.9\nvalidation accuracy: 0.86</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>losses[0]</code> is the first loss and <code>losses[-1]</code> is the last one. It goes from 1.708 to 0.305: the network learns.</li><li>It is right for 90% of the training photos, and for 86% of the new ones.</li></ul><p><code>leaf_tools</code> contains the training loop of step 3, to keep the example short. You will write it yourself in the project. The validation part has only 28 photos here, so one photo changes the score by 3.6%.</p><h3>Famous architectures</h3><div class=\"scroll\"><table><tr><th>Name</th><th>Year</th><th>The idea</th></tr><tr><td>LeNet</td><td>1998</td><td>first CNN in real use, for written digits</td></tr><tr><td>AlexNet</td><td>2012</td><td>bigger, on a GPU, with ReLU and dropout</td></tr><tr><td>VGG</td><td>2014</td><td>only 3 × 3 filters, many layers</td></tr><tr><td>ResNet</td><td>2015</td><td>residual connections, more than 100 layers</td></tr><tr><td>EfficientNet</td><td>2019</td><td>a good balance between depth, width and size</td></tr></table></div>"
}
],
"begin": "size, channels = 128, [16, 32, 64, 128, 128]\n\n# write your code here\n",
"solved": [
{
"h": "<p>You have photos of 128 × 128. You want 5 blocks that divide the size by 2, and the channels 16, 32, 64, 128, 128. How many inputs does the last Linear layer have, with a flatten? And with a global average?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The size:</strong> 128 → 64 → 32 → 16 → 8 → 4.</li><li><strong>Flatten:</strong> 128 channels × 4 × 4 = 2048 inputs.</li><li><strong>Global average:</strong> one number per channel, so 128 inputs.</li><li><strong>For 8 classes:</strong> 2048 × 8 + 8 = 16,392 parameters, or 128 × 8 + 8 = 1032.</li></ol>"
}
],
"solution": [
{
"c": "# the start size, and the maps of each block\nsize, channels = 128, [16, 32, 64, 128, 128]\n# take each block\nfor c in channels:\n    # each block divides the size by 2\n    size //= 2\n    # look at the size\n    print(f\"{c} maps of {size} x {size}\")\n# flatten keeps all the places, the average keeps one number for each map\nprint(\"flatten:\", channels[-1] * size * size, \" global average:\", channels[-1])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>16 maps of 64 x 64\n32 maps of 32 x 32\n64 maps of 16 x 16\n128 maps of 8 x 8\n128 maps of 4 x 4\nflatten: 2048  global average: 128</pre></div></div>"
}
],
"starter": "import torch\nfrom torch import nn\n\nclass LeafNet(nn.Module):\n    def __init__(self, classes):\n        super().__init__()\n\n    def forward(self, x):\n        pass\n\ndef parameters(model):\n    pass\n\n\nmodel = LeafNet(4)\nprint(model(torch.rand(2, 3, 32, 32)))\nprint(parameters(model))\n",
"tests": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nm = LeafNet(4)\no = m(torch.rand(2, 3, 32, 32))\nassert o is not None, \"forward returns nothing yet.\"\nassert o.shape == (2, 4), f\"For 2 photos and 4 classes, the output should be (2, 4), but it is {tuple(o.shape)}.\"\nassert LeafNet(8)(torch.rand(2, 3, 32, 32)).shape == (2, 8), \"Use the number of classes that you receive.\"\ntry: s = m(torch.rand(2, 3, 48, 64)).shape\nexcept RuntimeError as e: raise AssertionError(f\"The network does not work with 48 x 64 photos: {e}. Use a global average before the last layer, not a flatten.\") from None\nassert s == (2, 4), \"With 48 x 64 photos, the output should also be (2, 4).\"\nconvs = [l for l in m.modules() if isinstance(l, nn.Conv2d)]\nassert len(convs) >= 3, f\"Use at least 3 Conv2d layers. I found {len(convs)}.\"\nassert convs[0].in_channels == 3, \"The first layer receives 3 channels.\"\nn = sum(p.numel() for p in m.parameters())\nassert parameters(m) == n, f\"parameters(model) should be {n}, but it is {parameters(m)}.\"\nassert n < 30000, f\"The network has {n} parameters. The limit is 30,000: use fewer channels, or a global average.\"\nm.eval()\na = m(torch.rand(3, 3, 32, 32) * 3).detach()\nassert not torch.allclose(a.sum(1), torch.ones(3), atol=1e-4), \"The scores have a sum of 1. Remove the softmax: CrossEntropyLoss does it.\"\nd = m(torch.rand(2, 3, 32, 32)) - m(torch.rand(2, 3, 32, 32))\nm.train(); m.zero_grad(); nn.CrossEntropyLoss()(m(torch.rand(4, 3, 32, 32)), torch.tensor([0, 1, 2, 3])).backward()\nassert all(p.grad is not None for p in m.parameters()), \"Some layers are created but not used in forward.\"\nx = torch.zeros(2, 3, 32, 32); x[1] = 1.\nx2 = torch.rand(8, 3, 32, 32); y2 = torch.tensor([0, 1] * 4); x2[1::2, 0] = 1.; x2[::2, 0] = 0.\nopt = torch.optim.Adam(m.parameters(), lr=.01)\nfor _ in range(40): opt.zero_grad(); l = nn.CrossEntropyLoss()(m(x2), y2); l.backward(); opt.step()\nassert l.item() < .3, f\"The network cannot learn a very simple difference (red or not red): the loss is still {l.item():.2f}. Check that you did not forget a ReLU, and that no layer cuts the signal.\"\n",
"practice": [
{
"h": "<p>Write the class <code>LeafNet(nn.Module)</code>:</p><ul><li><code>LeafNet(classes)</code>, and an input of the shape (N, 3, H, W)</li><li>at least <strong>3</strong> convolution layers, with ReLU and with something that makes the maps smaller</li><li>the output has the shape (N, classes): raw scores, no softmax</li><li>it must work with photos of 32 × 32 <strong>and</strong> of 48 × 64, without any change</li><li>fewer than 30,000 parameters</li></ul><p>Write also <code>parameters(model)</code>, which returns the number of parameters.</p>"
}
],
"hints": [
"Write a function <code>block(a, b)</code> like in the course, with the channels 3 → 8 → 16 → 32.",
"In <code>forward</code>: <code>x = self.features(x)</code>, then <code>x = x.mean(dim=(2, 3))</code>, then the Linear layer.",
"<code>sum(p.numel() for p in model.parameters())</code>."
],
"quiz": [
{
"q": "How do the shapes change from the start to the end of a CNN?",
"right": "smaller maps, more channels",
"wrong": [
"bigger maps, fewer channels",
"nothing changes"
],
"see": 1,
"why": "We lose the exact position, but we know more about what is there."
},
{
"q": "You change the size of the photos, and PyTorch says that the shapes cannot be multiplied. What do you change?",
"right": "the number of inputs of the first Linear layer",
"wrong": [
"the learning rate",
"the names of the classes"
],
"see": 1,
"why": "It must be channels × height × width at the end."
},
{
"q": "What is the usual order in a block?",
"right": "convolution, batch norm, ReLU, pooling",
"wrong": [
"pooling, ReLU, convolution, batch norm",
"softmax, convolution, pooling"
],
"see": 0,
"why": "Find the features first, and then make the maps smaller."
}
],
"summary": [
{
"h": "<p>A CNN is a chain of blocks that find features and make the maps smaller. At the end, Linear layers choose the class.</p><h3>What to remember</h3><ul><li>Usual block: convolution, batch norm, ReLU, pooling.</li><li>The maps become smaller, and the number of channels grows.</li><li>The first Linear layer needs channels × height × width inputs. Change it if the size of the photos changes.</li></ul>"
}
]
},
"Leaffliction::Convolutional networks::Batch normalization": {
"level": 1,
"overview": [
{
"h": "<p><strong>Batch normalization</strong> standardizes the numbers inside the network. After a layer, each channel gets a mean of 0 and a std of 1, calculated on the current batch.</p><p>The training becomes faster and more stable, and the learning rate can be bigger.</p>"
}
],
"course": [
{
"h": "<h3>The problem</h3><p>You standardize the input of the network. But after some layers, the numbers can again be very big or very small. And when the first layers change, everything changes for the next layers.</p><h3>The calculation</h3><p>For each channel, over all the images of the batch and all the pixels:</p><ol><li>mean and variance of the channel</li><li><code>z = (x − mean) / sqrt(variance + eps)</code></li><li><code>output = weight × z + bias</code></li></ol><p>In point 3, <code>weight</code> and <code>bias</code> are two <strong>learned</strong> numbers per channel. They start at 1 and 0. So the network can choose another scale if it needs one.</p><p><strong>Example 1: three channels with the same scale</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\ntorch.manual_seed(0)\nx = torch.randn(16, 3, 8, 8) * torch.tensor([1., 50., 0.01]).reshape(1, 3, 1, 1) + 5\nlayer = nn.BatchNorm2d(3)\nout = layer(x)\nprint(\"std of each channel, before:\", x.std(dim=(0, 2, 3)))\nprint(\"std of each channel, after: \", out.std(dim=(0, 2, 3)))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>std of each channel, before: tensor([9.8364e-01, 5.0949e+01, 9.8606e-03])\nstd of each channel, after:  tensor([1.0005, 1.0005, 0.9527], grad_fn=&lt;SqrtBackward0&gt;)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We multiply the channels by 1, 50 and 0.01, so their scales are very different.</li><li><code>reshape(1, 3, 1, 1)</code> gives one number to each channel.</li><li>After the layer, the three stds are about 1.</li></ul><p>The third channel stays a little under 1, because of <code>eps</code>: its variance is very small.</p><h3>Training and prediction are different</h3><p>During the training, the mean comes from the batch. But for a prediction, you often have <strong>one</strong> photo. The result must not depend on the other photos in the batch.</p><p>So during the training, the layer also keeps a moving average of the mean and of the variance: <code>running_mean</code> and <code>running_var</code>. In evaluation mode, it uses these numbers.</p><p><strong>Example 2: training mode and evaluation mode</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\ntorch.manual_seed(0)\nlayer = nn.BatchNorm2d(1)\nfor _ in range(50):\n    layer(torch.randn(32, 1, 4, 4) * 2 + 10)\nprint(\"running mean:\", layer.running_mean, \"variance:\", layer.running_var)\n\none = torch.full((1, 1, 4, 4), 14.)\nprint(\"training mode:  \", layer(one)[0, 0, 0, 0].item())\nlayer.eval()\nprint(\"evaluation mode:\", round(layer(one)[0, 0, 0, 0].item(), 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>running mean: tensor([9.9618]) variance: tensor([3.9317])\ntraining mode:   0.0\nevaluation mode: 1.93</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We show 50 batches with a mean of 10 and a std of 2. The layer remembers 9.96 and a variance of 3.93 (2 × 2 = 4).</li><li>Then we give one image where every pixel is 14.</li><li>In training mode it gives 0, and this is useless.</li><li>In evaluation mode it gives about (14 - 10) / 2 = 2.</li></ul><p>In training mode, the photo is compared with itself: the result is always 0, and the information is lost. In evaluation mode, 14 is about 2 std above the mean, which is right.</p><p><strong>If you forget <code>model.eval()</code>, your predictions are wrong.</strong> With a CNN, this is one of the most common bugs.</p><h3>Practical points</h3><ul><li>The order is usually Conv → BatchNorm → ReLU.</li><li>The bias of the convolution is not useful before a batch norm. You can write <code>bias=False</code>.</li><li>Very small batches (1 to 4) give bad means. Use 16 or more if you can.</li></ul>"
}
],
"begin": "import torch\nfrom torch import nn\n\nx = torch.tensor([2., 4., 4., 6.]).reshape(4, 1, 1, 1)\n\n# write your code here\n",
"solved": [
{
"h": "<p>One channel of a batch contains the four numbers 2, 4, 4, 6. Calculate the output of the batch norm, with the starting weight and bias.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Mean:</strong> (2 + 4 + 4 + 6) / 4 = 4.</li><li><strong>Variance:</strong> (4 + 0 + 0 + 4) / 4 = 2, so the std is 1.414.</li><li><strong>Output:</strong> −2 / 1.414 = −1.414, then 0, 0 and 1.414.</li><li><strong>Weight 1 and bias 0</strong> change nothing.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\n\n# 4 photos, 1 channel, 1 × 1 pixel\nx = torch.tensor([2., 4., 4., 6.]).reshape(4, 1, 1, 1)\n# subtract the mean 4, divide by the std: the weight is 1 and the bias is 0\nprint(nn.BatchNorm2d(1)(x).reshape(4))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>tensor([-1.4142,  0.0000,  0.0000,  1.4142], grad_fn=&lt;ReshapeBackward0&gt;)</pre></div></div>"
}
],
"starter": "import numpy as np\n\nclass BatchNorm:\n    def __init__(self, channels, momentum=0.1, eps=1e-5):\n        pass\n\n    def forward(self, x, training):\n        pass\n\n\nlayer = BatchNorm(1)\nx = np.array([2.0, 4, 4, 6]).reshape(4, 1, 1, 1)\nprint(layer.forward(x, training=True))\n",
"tests": "import numpy as np\nb = BatchNorm(3)\nfor n, v in ((\"weight\", 1), (\"bias\", 0), (\"running_mean\", 0), (\"running_var\", 1)):\n    assert hasattr(b, n), f\"Create self.{n} in __init__.\"\n    assert np.shape(getattr(b, n)) == (3,) and np.allclose(getattr(b, n), v), f\"At the start, {n} should contain 3 times the number {v}.\"\nx = np.random.default_rng(0).normal(size=(8, 3, 4, 5)) * np.array([1, 20, .3])[:, None, None] + np.array([0, 5, -2])[:, None, None]; keep = x.copy()\no = b.forward(x, True)\nassert o is not None, \"forward returns nothing yet.\"\nassert np.shape(o) == x.shape, f\"The output should have the shape {x.shape}, but it has {np.shape(o)}.\"\nassert np.allclose(o.mean((0, 2, 3)), 0, atol=1e-6), \"In training mode, each channel should have a mean of 0. Use axis=(0, 2, 3).\"\nassert np.allclose(o.std((0, 2, 3)), 1, atol=1e-3), \"In training mode, each channel should have a std of 1.\"\nm, v = x.mean((0, 2, 3)), x.var((0, 2, 3))\nassert np.allclose(b.running_mean, .1 * m), f\"After one batch, running_mean should be 0.9 × 0 + 0.1 × the mean of the batch: {np.round(.1 * m, 3)}. You have {np.round(b.running_mean, 3)}.\"\nassert np.allclose(b.running_var, .9 + .1 * v), \"After one batch, running_var should be 0.9 × 1 + 0.1 × the variance of the batch.\"\nrm, rv = b.running_mean.copy(), b.running_var.copy()\ne = b.forward(x[:1], False)\nassert np.allclose(b.running_mean, rm) and np.allclose(b.running_var, rv), \"In evaluation mode, the running values may not change.\"\nassert np.allclose(e, (x[:1] - rm[:, None, None]) / np.sqrt(rv[:, None, None] + 1e-5)), \"In evaluation mode, use the running mean and variance, not those of the batch.\"\nb.weight = np.array([2., 1, 1]); b.bias = np.array([0, 7., 0]); o2 = b.forward(x, True)\nassert np.allclose(o2[:, 0], o[:, 0] * 2) and np.allclose(o2[:, 1], o[:, 1] + 7), \"At the end, multiply by self.weight and add self.bias, for each channel.\"\nassert np.isfinite(BatchNorm(1).forward(np.ones((4, 1, 2, 2)), True)).all(), \"If all the values are the same, the variance is 0. Add eps under the square root.\"\nassert np.allclose(BatchNorm(1, momentum=.5).forward(x[:, :1], True).mean(), 0, atol=1e-6), \"Use the parameters of __init__.\"\nassert (x == keep).all(), \"You changed x.\"\n",
"practice": [
{
"h": "<p>Write the class <code>BatchNorm</code> with NumPy, for arrays of the shape (N, C, H, W):</p><ul><li><code>BatchNorm(channels, momentum=0.1, eps=1e-5)</code> creates <code>weight</code> (ones), <code>bias</code> (zeros), <code>running_mean</code> (zeros) and <code>running_var</code> (ones). Each one has the shape (channels,).</li><li><code>forward(x, training)</code> returns the output, with the same shape as x.</li><li>If <code>training</code> is True: use the mean and the variance of the batch, and update the two running values: <code>running = (1 − momentum) × running + momentum × new</code></li><li>If it is False: use the running values, and do not change them.</li></ul><p>(For the running variance, PyTorch divides by n − 1. Here, use the normal variance, <code>x.var</code>, everywhere.)</p>"
}
],
"hints": [
"<code>x.mean(axis=(0, 2, 3))</code> and <code>x.var(axis=(0, 2, 3))</code> give one number per channel.",
"For the broadcasting, (C,) must become (C, 1, 1): <code>mean[:, None, None]</code>.",
"Choose the mean and the variance with an <code>if training</code>, then write the calculation only one time."
],
"quiz": [
{
"q": "What does a batch norm do for each channel?",
"right": "mean 0 and std 1, then a learned scale",
"wrong": [
"it removes the channel",
"it keeps the biggest value"
],
"see": 1,
"why": "The two learned numbers let the network choose another scale."
},
{
"q": "You forget <code>model.eval()</code> for one photo. What is wrong?",
"right": "the photo is compared only with itself",
"wrong": [
"the photo is resized",
"nothing"
],
"see": 2,
"why": "In evaluation mode, the layer uses the moving averages of the training."
},
{
"q": "Which batch size is bad for a batch norm?",
"right": "2",
"wrong": [
"32",
"64"
],
"see": 3,
"why": "Very small batches give bad means."
}
],
"summary": [
{
"h": "<p>Batch norm gives each channel a mean of 0 and a std of 1 inside the network. So the training is faster and more stable.</p><h3>What to remember</h3><ul><li>After that, two learned numbers can choose another scale.</li><li>In the training it uses the batch. In the prediction it uses saved averages, so call <code>model.eval()</code>.</li><li>It does not work well with very small batches.</li></ul>"
}
]
},
"Leaffliction::Convolutional networks::Residual connections (ResNet)": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>residual connection</strong> adds the input of a block to its output: <code>output = F(x) + x</code>. The block only learns what to <strong>change</strong>.</p><p>With this one plus sign, we can train networks with 100 layers and more.</p>"
}
],
"course": [
{
"h": "<h3>The strange problem</h3><p>More layers should be better. But in 2015, a normal network with 56 layers was worse than one with 20 layers, <strong>even on the training data</strong>. So it was not overfitting: the training itself did not work well.</p><p>A block that should change nothing must learn to copy its input exactly. With convolutions and ReLU, this is difficult. With <code>F(x) + x</code>, it is easy: F only has to give 0.</p><h3>The gradient has a free road</h3><p>The derivative of <code>F(x) + x</code> is <code>F&#x27;(x) + 1</code>. Even if F'(x) is almost 0, the gradient still passes, thanks to the 1.</p><p><strong>Example 1: the gradient after 30 layers</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\ndef first_gradient(residual, layers=30):\n    torch.manual_seed(0)\n    x = torch.randn(4, 16, requires_grad=True)\n    h = x\n    for _ in range(layers):\n        change = torch.tanh(nn.Linear(16, 16)(h)) * 0.5\n        h = h + change if residual else change\n    h.sum().backward()\n    return x.grad.abs().mean().item()\n\nprint(f\"30 layers, normal:   {first_gradient(False):.1e}\")\nprint(f\"30 layers, residual: {first_gradient(True):.1e}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>30 layers, normal:   4.0e-18\n30 layers, residual: 1.6e+00</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>.1e</code> writes a small number in a short way: <code>4.0e-18</code> has 17 zeros after the point.</li><li>Without the <code>+ x</code>, almost nothing arrives at the first layer.</li><li>With it, the gradient is 1.6: the first layer can learn.</li></ul><p>In the normal network, the first layer receives almost nothing: the vanishing gradient of step 3.</p><h3>The block of ResNet</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>x ──► conv 3×3 ─► batch norm ─► ReLU ─► conv 3×3 ─► batch norm ──► + ──► ReLU ──►\n └───────────────────────── the same x ─────────────────────────────┘</pre></div></div>"
},
{
"h": "<p>The second ReLU comes <strong>after</strong> the sum.</p><h3>When the shapes are different</h3><p>You can only add two tensors with the same shape. If the block changes the number of channels or the size, x must change too. A convolution of <strong>1 × 1</strong> does this: it mixes the channels, pixel by pixel. With <code>stride=2</code>, it also divides the size.</p><p><strong>Example 2: change the shape of x</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\nx = torch.rand(2, 16, 8, 8)\nprint(tuple(nn.Conv2d(16, 32, kernel_size=1, stride=2)(x).shape))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(2, 32, 4, 4)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>A 1 × 1 filter looks at one pixel at a time. It changes the channels from 16 to 32.</li><li><code>stride=2</code> cuts the size in half: 8 becomes 4.</li></ul><h3>ResNet-18</h3><p>The famous small version: one first layer, then 8 blocks of 2 convolutions, then a global average and one Linear layer. 1 + 16 + 1 = 18 layers with weights, 11.7 million parameters. You will reuse it in the lesson about transfer learning.</p>"
}
],
"begin": "import torch\nfrom torch import nn\n\nx = torch.tensor([[1., 2., 3.]])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Show that a residual block can \"do nothing\" very easily: put all the weights of F at 0 and look at the output.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>F(x) = 0</strong> when all the weights and biases are 0.</li><li><strong>Normal block:</strong> the output is 0. All the information is lost.</li><li><strong>Residual block:</strong> the output is 0 + x = x. The information passes.</li><li><strong>So</strong> a useless block is not dangerous. You can add layers without a big risk.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\n\n# the input\nx = torch.tensor([[1., 2., 3.]])\n# the function F of the block\nf = nn.Linear(3, 3)\n# no gradient is needed here\nwith torch.no_grad():\n    # all the weights at 0\n    f.weight.zero_()\n    # the bias at 0\n    f.bias.zero_()\n    # without the shortcut, everything is lost\n    print(\"normal:  \", f(x))\n    # with the shortcut, the input comes out unchanged\n    print(\"residual:\", f(x) + x)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>normal:   tensor([[0., 0., 0.]])\nresidual: tensor([[1., 2., 3.]])</pre></div></div>"
}
],
"starter": "import torch\nfrom torch import nn\n\nclass ResidualBlock(nn.Module):\n    def __init__(self, inputs, outputs, stride=1):\n        super().__init__()\n\n    def forward(self, x):\n        pass\n\n\nx = torch.rand(2, 8, 16, 16)\nprint(ResidualBlock(8, 8)(x))\nprint(ResidualBlock(8, 16, stride=2)(x))\n",
"tests": "import torch\nfrom torch import nn\ntorch.manual_seed(0); x = torch.randn(4, 8, 12, 12)\nb = ResidualBlock(8, 8); o = b(x)\nassert o is not None, \"forward returns nothing yet.\"\nassert o.shape == x.shape, f\"With the same number of channels and a stride of 1, the shape should stay {tuple(x.shape)}, but it is {tuple(o.shape)}.\"\nassert hasattr(b, \"shortcut\"), \"Call the second road self.shortcut.\"\nassert isinstance(b.shortcut, nn.Identity), \"If the shape does not change, the shortcut should be nn.Identity().\"\nconvs = [m for m in b.modules() if isinstance(m, nn.Conv2d)]\nassert len(convs) == 2 and all(c.kernel_size == (3, 3) for c in convs), f\"The main road needs two 3 x 3 convolutions. I found {len(convs)}.\"\nassert sum(isinstance(m, nn.BatchNorm2d) for m in b.modules()) == 2, \"Each convolution of the main road needs its own batch norm.\"\nc = ResidualBlock(8, 16, stride=2); o = c(x)\nassert o.shape == (4, 16, 6, 6), f\"ResidualBlock(8, 16, stride=2) should give (4, 16, 6, 6), but it gives {tuple(o.shape)}.\"\ns = [m for m in c.shortcut.modules() if isinstance(m, nn.Conv2d)]\nassert len(s) == 1 and s[0].kernel_size == (1, 1) and s[0].stride == (2, 2), \"When the shape changes, the shortcut needs a 1 x 1 convolution with the same stride.\"\nassert any(isinstance(m, nn.BatchNorm2d) for m in c.shortcut.modules()), \"Add a batch norm after the 1 x 1 convolution of the shortcut.\"\nassert ResidualBlock(8, 16)(x).shape == (4, 16, 12, 12), \"The block should also work when only the number of channels changes.\"\nassert ResidualBlock(8, 8, stride=2)(x).shape == (4, 8, 6, 6), \"The block should also work when only the stride changes: then x needs the 1 x 1 convolution too.\"\nwith torch.no_grad():\n    for p in b.parameters(): p.zero_()\nr = b(x)\nassert not (r == 0).all(), \"With all the weights at 0, the output is 0: you do not add x.\"\nassert torch.allclose(r, torch.relu(x)), \"With all the weights at 0, the output should be relu(x). Apply the last ReLU after the sum.\"\nb = ResidualBlock(8, 8); b(x).sum().backward()\nassert all(p.grad is not None for p in b.parameters()), \"Some layers are created but not used.\"\n",
"practice": [
{
"h": "<p>Write <code>ResidualBlock(nn.Module)</code>:</p><ul><li><code>ResidualBlock(inputs, outputs, stride=1)</code></li><li>the main road: conv 3 × 3 (with this stride, padding 1), batch norm, ReLU, conv 3 × 3 (stride 1, padding 1), batch norm</li><li>the second road, called <code>self.shortcut</code>: <code>nn.Identity()</code> if the shape does not change. If not, a 1 × 1 convolution with the same stride, then a batch norm.</li><li>the output: ReLU of the sum of the two roads</li></ul>"
}
],
"hints": [
"<code>self.main = nn.Sequential(...)</code> with the five layers. No ReLU at the end.",
"The condition for the simple case: <code>stride == 1 and inputs == outputs</code>.",
"<code>return torch.relu(self.main(x) + self.shortcut(x))</code>."
],
"quiz": [
{
"q": "In <code>F(x) + x</code>, what does the block learn?",
"right": "only what to change",
"wrong": [
"to copy the input",
"the class of the photo"
],
"see": 0,
"why": "To change nothing, F only has to give 0."
},
{
"q": "Why does the gradient pass well?",
"right": "the + x adds 1 to the derivative",
"wrong": [
"there are fewer layers",
"the learning rate is bigger"
],
"see": 1,
"why": "Even if the slope of F is almost 0, the 1 stays."
},
{
"q": "The block changes the number of channels. What do you do with x?",
"right": "a convolution of 1 × 1",
"wrong": [
"add it without any change",
"remove it"
],
"see": 3,
"why": "You can only add two tensors with the same shape."
}
],
"summary": [
{
"h": "<p>Add the input of a block to its output: <code>F(x) + x</code>. The block learns only what to change.</p><h3>What to remember</h3><ul><li>The <code>+ x</code> gives the gradient a direct way back. So very deep networks can learn.</li><li>The two tensors must have the same shape. If not, use a 1 × 1 convolution on x.</li><li>To change nothing, the block only has to give 0.</li></ul>"
}
]
},
"Leaffliction::Working with real data::Class imbalance": {
"level": 2,
"overview": [
{
"h": "<p>The data is <strong>imbalanced</strong> when some classes have many more examples than others. In a real dataset of leaves, there can be 1600 healthy ones and only 275 with rust.</p><p>The network learns the big classes and forgets the small ones. And the accuracy does not show it.</p>"
}
],
"course": [
{
"h": "<h3>Why does the network do this?</h3><p>The loss is a mean over all the examples. If rust is only 10% of the photos, always saying \"not rust\" costs very little.</p><p><strong>Example 1: a good accuracy that hides a problem</strong></p>"
},
{
"c": "import numpy as np\n\ncounts = {\"healthy\": 60, \"Black_rot\": 36, \"scab\": 28, \"rust\": 16}\ntotal = sum(counts.values())\nfor name, n in counts.items():\n    print(f\"{name:10} {n:3}  {n / total:.0%}\")\n\nright = {\"healthy\": 60, \"Black_rot\": 34, \"scab\": 26, \"rust\": 0}\nprint(\"accuracy:\", round(sum(right.values()) / total, 2))\nrecalls = [right[k] / counts[k] for k in counts]\nprint(\"mean recall:\", round(float(np.mean(recalls)), 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>healthy     60  43%\nBlack_rot   36  26%\nscab        28  20%\nrust        16  11%\naccuracy: 0.86\nmean recall: 0.72</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>.0%</code> writes a part as a percentage: 60 / 140 = 43%.</li><li>This model never says rust, but its accuracy is still 86%.</li><li>The recall of rust is 0, so the mean recall is only 72%. This number shows the problem.</li></ul><p>86% looks good, but every plant with rust is missed. So look at the <strong>recall of each class</strong>, or at their mean, also called balanced accuracy.</p><h3>Three solutions</h3><div class=\"scroll\"><table><tr><th>Solution</th><th>How</th><th>Attention</th></tr><tr><td>Collect more photos</td><td>the best one</td><td>slow and expensive</td></tr><tr><td><strong>Oversampling</strong></td><td>show the photos of the small classes many times</td><td>the network can learn these few photos by heart</td></tr><tr><td><strong>Augmentation</strong></td><td>make new versions of the small classes</td><td>the topic of the next lesson</td></tr><tr><td><strong>Class weights</strong></td><td>an error on a small class costs more</td><td>the loss is less stable</td></tr></table></div><p>Undersampling, which means throwing away photos of the big classes, is also possible. But you lose data.</p><h3>Class weights in PyTorch</h3><p>A common formula: <code>weight = total / (number of classes × count)</code>. A class with an average size gets 1.</p><p><strong>Example 2: a weight for each class</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\ncounts = torch.tensor([60., 36, 28, 16])\nweights = counts.sum() / (len(counts) * counts)\nprint(weights)\nloss_function = nn.CrossEntropyLoss(weight=weights)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>tensor([0.5833, 0.9722, 1.2500, 2.1875])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>For healthy: 140 / (4 × 60) = 0.58. For rust: 140 / (4 × 16) = 2.19.</li><li>So a mistake on rust costs almost 4 times more than a mistake on healthy.</li><li>We give these weights to the loss function.</li></ul><h3>Only in the training</h3><p>Balance the <strong>training</strong> part. Do not touch the validation part: it must look like the real world. And cut the data <strong>before</strong> the oversampling. If not, copies of the same photo are in the two parts, and your score is false.</p>"
}
],
"begin": "counts = [900, 100]\n\n# write your code here\n",
"solved": [
{
"h": "<p>A dataset has 900 healthy leaves and 100 sick ones. What accuracy do you get with a model that always says \"healthy\"? What are the class weights?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Always healthy:</strong> 900 right answers of 1000, so 90%. Without learning anything.</li><li><strong>Recalls:</strong> 1.0 for healthy and 0.0 for sick, so the mean is 0.5. This is the score of a coin.</li><li><strong>Weights:</strong> 1000 / (2 × 900) = 0.56 and 1000 / (2 × 100) = 5.</li><li><strong>So</strong> an error on a sick leaf costs 9 times more.</li></ol>"
}
],
"solution": [
{
"c": "# healthy, sick\ncounts = [900, 100]\n# all the photos\ntotal = sum(counts)\n# 90%, and it finds no sick leaf\nprint(\"always healthy:\", counts[0] / total)\n# the rare class gets the bigger weight\nprint(\"weights:\", [round(total / (len(counts) * n), 2) for n in counts])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>always healthy: 0.9\nweights: [0.56, 5.0]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef class_weights(labels):\n    pass\n\ndef oversample(labels, seed=0):\n    pass\n\ndef mean_recall(labels, guesses):\n    pass\n\n\nlabels = np.array([0, 0, 0, 0, 0, 1, 1, 2])\nprint(class_weights(labels))\nprint(oversample(labels))\nprint(mean_recall(labels, np.zeros(8, dtype=int)))\n",
"tests": "import numpy as np\ny = np.array([0] * 30 + [1] * 12 + [2] * 6); np.random.default_rng(0).shuffle(y); keep = y.copy()\nw = class_weights(y)\nassert w is not None, \"class_weights returns nothing yet.\"\nassert np.shape(w) == (3,), f\"class_weights should return one weight per class, so 3. You have the shape {np.shape(w)}.\"\nassert np.allclose(w, [48 / 90, 48 / 36, 48 / 18]), f\"The weights should be {np.round([48 / 90, 48 / 36, 48 / 18], 3)}, but you have {np.round(np.asarray(w, dtype=float), 3)}.\"\no = oversample(y)\nassert o is not None, \"oversample returns nothing yet.\"\no = np.asarray(o)\nassert o.dtype.kind in \"iu\" and o.max() < 48 and o.min() >= 0, \"oversample should return positions in labels (ints), not the labels.\"\nassert set(o.tolist()) == set(range(48)), \"Each original position must be in the result at least one time.\"\nc = np.bincount(y[o])\nassert (c == 30).all(), f\"Each class should have 30 positions, like the biggest one. You have {c.tolist()}.\"\nassert np.bincount(o)[y == 0].max() == 1, \"The positions of the biggest class should appear only once.\"\nassert not (np.diff(y[o]) >= 0).all() and not np.array_equal(o[:48], np.arange(48)), \"Shuffle the result: all the copies are at the end.\"\nassert np.array_equal(o, oversample(y)) and not np.array_equal(o, oversample(y, seed=1)), \"The same seed should give the same result, and another seed another result.\"\ng = y.copy(); g[np.flatnonzero(y == 2)[:3]] = 0\nr = mean_recall(y, g)\nassert r is not None, \"mean_recall returns nothing yet.\"\nassert abs(r - (1 + 1 + .5) / 3) < 1e-9, f\"The recalls are 1, 1 and 0.5, so the mean is 0.833. You have {r:.3f}. This is not the accuracy.\"\nassert abs(mean_recall(y, np.zeros(48, int)) - 1 / 3) < 1e-9, \"Always saying 0 should give 1/3.\"\nassert (y == keep).all(), \"You changed labels.\"\n",
"practice": [
{
"h": "<p><code>labels</code> is a NumPy array of class numbers: 0, 1, 2... Each class has at least one example.</p><ol><li><code>class_weights(labels)</code> returns an array with one weight per class, with the formula of the course.</li><li><code>oversample(labels, seed=0)</code> returns an array of <strong>positions</strong>. Every original position is there. The small classes get more positions, taken at random in their own class, until each class has the size of the biggest one. Shuffle the result.</li><li><code>mean_recall(labels, guesses)</code> returns the mean of the recalls of the classes.</li></ol>"
}
],
"hints": [
"<code>np.bincount(labels)</code> counts each class number.",
"For one class: <code>places = np.flatnonzero(labels == c)</code>, then <code>rng.choice(places, biggest - len(places))</code>.",
"<code>(guesses[labels == c] == c).mean()</code> is the recall of the class c."
],
"quiz": [
{
"q": "The accuracy is 86%, but all the leaves with rust are missed. What do you look at?",
"right": "the recall of each class",
"wrong": [
"the training time",
"the size of the images"
],
"see": 0,
"why": "A mean over all the photos hides the small classes."
},
{
"q": "What do class weights change?",
"right": "an error on a small class costs more",
"wrong": [
"the small class gets more photos",
"the big class is removed"
],
"see": 2,
"why": "A class with an average size has a weight of 1."
},
{
"q": "Which part do you balance?",
"right": "only the training part",
"wrong": [
"only the validation part",
"both parts"
],
"see": 3,
"why": "The validation must look like the real world."
}
],
"summary": [
{
"h": "<p>When one class has many more photos than another, the network forgets the small class. And the accuracy hides it.</p><h3>What to remember</h3><ul><li>Look at the recall of <strong>each</strong> class.</li><li>Repair it with class weights, by showing the small classes more often, or with augmentation.</li><li>Balance the training part only. The validation stays like the real world.</li></ul>"
}
]
},
"Leaffliction::Working with real data::Data augmentation": {
"level": 2,
"overview": [
{
"h": "<p><strong>Data augmentation</strong> makes new training images from the ones that you have: turn them, mirror them, change the light. The label stays the same.</p><p>A leaf with rust is still a leaf with rust when you turn it. The network sees more variety, so it overfits less.</p>"
}
],
"course": [
{
"h": "<h3>The classic transformations</h3><p><strong>Example: seven versions of one photo</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\nimport numpy as np\n\nimage = cv2.cvtColor(cv2.imread(\"leaves/Apple_Black_rot/002.png\"), cv2.COLOR_BGR2RGB)\nheight, width = image.shape[:2]\ncenter = (width / 2, height / 2)\n\ndef move(matrix):\n    return cv2.warpAffine(image, matrix, (width, height), borderMode=cv2.BORDER_REPLICATE)\n\nversions = {\n    \"original\": image,\n    \"flip\": image[:, ::-1],\n    \"rotate 30\": move(cv2.getRotationMatrix2D(center, 30, 1)),\n    \"zoom\": move(cv2.getRotationMatrix2D(center, 0, 1.4)),\n    \"shear\": move(np.float32([[1, 0.25, -8], [0, 1, 0]])),\n    \"light\": cv2.convertScaleAbs(image, alpha=1.3),\n    \"blur\": cv2.GaussianBlur(image, (5, 5), 0),\n}\nfigure, axes = plt.subplots(1, 7, figsize=(14, 2.3))\nfor ax, (name, version) in zip(axes, versions.items()):\n    ax.imshow(version)\n    ax.set_title(name)\n    ax.axis(\"off\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/data-augmentation-1.png\" width=\"1215\" height=\"190\" alt=\"seven versions of one photo\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>image[:, ::-1]</code> reads the columns from right to left: a mirror.</li><li><code>getRotationMatrix2D(center, 30, 1)</code> turns the photo by 30 degrees. With 0 degrees and 1.4, it only zooms.</li><li><code>alpha=1.3</code> makes each pixel 1.3 times lighter.</li><li>It is still the same leaf with the same disease, so the class does not change.</li></ul><p><code>warpAffine</code> moves the pixels with a small matrix. <code>BORDER_REPLICATE</code> fills the empty corners with the color of the border. Without it, the corners are black, and the network could learn \"black corner = augmented class\".</p><h3>Does the label stay right?</h3><p>Ask this question for <strong>each</strong> transformation:</p><ul><li>A mirror is fine for leaves. For letters it is wrong: b becomes d.</li><li>Changing the light is fine. Changing the <strong>color</strong> too much is dangerous here: orange spots are the sign of rust.</li><li>A strong zoom can cut the spots out. Then the leaf looks healthy, but the label says sick.</li></ul><h3>On the fly, or in files?</h3><ul><li><strong>On the fly:</strong> a new random version at each epoch, in the Dataset. The disk stays small, and the network never sees exactly the same photo.</li><li><strong>In files:</strong> you make the images one time and save them. Your project asks for this, to balance the classes.</li></ul><h3>The two rules</h3><ol><li>Only the <strong>training</strong> images. Never the validation images.</li><li>Cut the data first, then augment. Two versions of the same leaf in the two parts is a data leak.</li></ol>"
}
],
"begin": "import numpy as np\nimport torch\nfrom torch import nn\nfrom leaf_tools import accuracy, load_folder, train\n\ndef block(a, b):\n    return nn.Sequential(nn.Conv2d(a, b, 3, padding=1), nn.BatchNorm2d(b), nn.ReLU(), nn.MaxPool2d(2))\n\nX, y, names = load_folder(\"leaves\", 32)\norder = np.random.default_rng(0).permutation(len(X))\nfew, others = torch.tensor(order[:70]), torch.tensor(order[70:])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Show the effect: train the same network with and without augmentation, on 70 photos, and test on the other 70.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Few photos,</strong> so the network overfits easily.</li><li><strong>The same start</strong> for both: the same seed, the same number of epochs.</li><li><strong>Compare the training and the validation accuracy.</strong> Without augmentation, the gap should be bigger.</li><li><strong>One run is not a proof.</strong> So I ran it with 4 seeds. The table is under the code.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\nfrom leaf_tools import accuracy, load_folder, train\n\n# one block of the network\ndef block(a, b):\n    # filter, normalize, activate, divide the size by 2\n    return nn.Sequential(nn.Conv2d(a, b, 3, padding=1), nn.BatchNorm2d(b), nn.ReLU(), nn.MaxPool2d(2))\n\n# the photos as tensors\nX, y, names = load_folder(\"leaves\", 32)\n# mix the positions\norder = np.random.default_rng(0).permutation(len(X))\n# 70 photos to train, 70 to test\nfew, others = torch.tensor(order[:70]), torch.tensor(order[70:])\n# without, then with augmentation\nfor augment in (False, True):\n    # the same start for both\n    torch.manual_seed(0)\n    # three blocks, then the answer for 4 classes\n    model = nn.Sequential(block(3, 8), block(8, 16), block(16, 16), nn.Flatten(), nn.Linear(256, 4))\n    # train it\n    train(model, X[few], y[few], epochs=25, augment=augment)\n    # accuracy on the photos it knows, and on the others\n    a, b = accuracy(model, X[few], y[few]), accuracy(model, X[others], y[others])\n    # compare the two lines\n    print(f\"augmentation {augment!s:5}  training {a:.2f}  others {b:.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>augmentation False  training 1.00  others 0.67\naugmentation True   training 0.83  others 0.74</pre></div></div>"
},
{
"h": "<p>The accuracy on the other photos, for the seeds 0, 1, 2 and 3:</p><div class=\"scroll\"><table><tr><th></th><th>25 epochs</th><th>70 epochs</th></tr><tr><td>without augmentation</td><td>0.67, 0.79, 0.67, 0.74</td><td>0.73, 0.81, 0.77, 0.79</td></tr><tr><td>with augmentation</td><td>0.74, 0.89, 0.87, 0.91</td><td>0.97, 0.99, 1.00, 1.00</td></tr></table></div><p>Two things to learn. Without augmentation, the training accuracy is quickly 1.00, and more epochs help only a little: there is nothing new to see. With augmentation, the training is <strong>harder</strong>, so it needs <strong>more epochs</strong>. If you stop too early, you may think that augmentation does not help.</p>"
}
],
"starter": "import cv2\nimport numpy as np\n\ndef flip(image):\n    pass\n\ndef rotate(image, angle):\n    pass\n\ndef light(image, factor):\n    pass\n\ndef augment(image, rng):\n    pass\n\n\nimage = cv2.imread(\"leaves/Apple_rust/001.png\")\nrng = np.random.default_rng(0)\nprint(augment(image, rng))\n",
"tests": "import numpy as np, cv2\nim = cv2.imread(\"leaves/Apple_rust/002.png\"); keep = im.copy()\nf = flip(im)\nassert f is not None, \"flip returns nothing yet.\"\nassert f.shape == im.shape and (f == im[:, ::-1]).all(), \"flip should exchange left and right. Is it up and down now?\"\nassert not np.shares_memory(f, im), \"flip should return a copy.\"\nr = rotate(im, 90)\nassert r is not None, \"rotate returns nothing yet.\"\nassert r.shape == im.shape and r.dtype == np.uint8, f\"rotate should keep the shape {im.shape} and uint8.\"\nt = np.zeros((41, 41, 3), np.uint8) + 90; t[20, 30:36] = 255\nq = rotate(t, 90)\nassert q[5:12, 20].max() > 200 or q[29:36, 20].max() > 200, \"The image does not turn around its center.\"\nassert np.abs(rotate(im, 0).astype(int) - im).max() <= 1, \"With an angle of 0, the image should not change.\"\nw = np.full((40, 60, 3), 200, np.uint8)\nassert w.shape == rotate(w, 30).shape, \"rotate should also keep the size of an image that is not a square. warpAffine wants (width, height).\"\nassert rotate(w, 30).min() > 150, \"The corners are black after a rotation. Use borderMode=cv2.BORDER_REPLICATE.\"\nl = light(im, 1.5)\nassert l is not None, \"light returns nothing yet.\"\nassert l.dtype == np.uint8 and np.abs(l.astype(int) - np.minimum(im.astype(float) * 1.5, 255)).max() <= 1, \"light should multiply, and stop at 255. A light pixel became dark?\"\na = [augment(im, np.random.default_rng(s)) for s in range(40)]\nassert a[0] is not None, \"augment returns nothing yet.\"\nassert all(x.shape == im.shape and x.dtype == np.uint8 for x in a), \"augment should keep the shape and uint8.\"\nassert len({x.tobytes() for x in a}) > 30, \"augment should give another image for almost each random generator.\"\nassert (augment(im, np.random.default_rng(3)) == a[3]).all(), \"With the same rng, augment should give the same image. Use rng for every random number.\"\nm = np.array([x.mean() for x in a]) / im.mean()\nassert m.min() < .92 and m.max() > 1.08 and m.min() > .7 and m.max() < 1.3, \"The light should change by a factor between 0.8 and 1.2.\"\nhalf = np.full((40, 40, 3), 60, np.uint8); half[:, 30:] = 200\nn = sum(augment(half, np.random.default_rng(s))[20, :8].mean() > 120 for s in range(60))\nassert 15 < n < 45, f\"The flip should happen about one time out of two. In 60 tries, I saw it {n} times.\"\nassert (im == keep).all(), \"You changed the image that you received.\"\n",
"practice": [
{
"h": "<p>The images are RGB, <code>uint8</code>, with the shape (height, width, 3). Never change the image that you receive.</p><ol><li><code>flip(image)</code>: left and right exchanged. Return a copy.</li><li><code>rotate(image, angle)</code>: turn around the center, in degrees, with the same size at the end. No black corners.</li><li><code>light(image, factor)</code>: multiply by the factor, without going past 255. Return <code>uint8</code>.</li><li><code>augment(image, rng)</code>: a random mix. Flip one time out of two, an angle between −25 and 25, and a factor between 0.8 and 1.2. Use only <code>rng</code> for the random numbers.</li></ol>"
}
],
"hints": [
"<code>image[:, ::-1].copy()</code>.",
"<code>cv2.getRotationMatrix2D((width / 2, height / 2), angle, 1)</code>, then <code>cv2.warpAffine(image, matrix, (width, height), borderMode=cv2.BORDER_REPLICATE)</code>.",
"<code>if rng.random() &lt; 0.5: image = flip(image)</code>, then <code>rng.uniform(-25, 25)</code>."
],
"quiz": [
{
"q": "Which transformation is dangerous for rust, which has orange spots?",
"right": "changing the color a lot",
"wrong": [
"a mirror",
"a small rotation"
],
"see": 1,
"why": "Always ask: does the label stay right?"
},
{
"q": "What is the advantage of augmentation on the fly?",
"right": "a new random version at each epoch",
"wrong": [
"the validation is easier",
"the images are saved on the disk"
],
"see": 2,
"why": "The network almost never sees exactly the same photo."
},
{
"q": "When do you augment?",
"right": "after the split, only the training images",
"wrong": [
"before the split",
"after the split, all the images"
],
"see": 3,
"why": "Two versions of one leaf in the two parts is a leak."
}
],
"summary": [
{
"h": "<p>Make new training images by small changes: turn, mirror, change the light. The label stays the same.</p><h3>What to remember</h3><ul><li>It helps against overfitting, because the network almost never sees the same photo two times.</li><li>Ask for each change: is the label still right? For rust, do not change the color a lot.</li><li>Split first. Then augment only the training part.</li></ul>"
}
]
},
"Leaffliction::Working with real data::Experiment tracking": {
"level": 2,
"overview": [
{
"h": "<p>You will train the network 20 or 50 times, with other sizes, rates and augmentations. After two days, you do not know any more which run gave 91%.</p><p><strong>Experiment tracking</strong> means: for each run, save the settings and the result. Always, and by program, not by hand.</p>"
}
],
"course": [
{
"h": "<h3>What to save</h3><div class=\"scroll\"><table><tr><th>Save</th><th>Why</th></tr><tr><td>all the settings: rate, batch, epochs, size, seed</td><td>to do the same run again</td></tr><tr><td>the results: loss and accuracy, training and validation</td><td>to compare</td></tr><tr><td>the time and the date</td><td>a slow model can be a bad choice</td></tr><tr><td>the file of the weights</td><td>to use the best model</td></tr><tr><td>the version of the code (git commit)</td><td>the code changes too</td></tr></table></div><h3>The simplest way: one line per run</h3><p>The format <strong>JSON Lines</strong> has one JSON object on each line. To add a run, open the file with <code>&quot;a&quot;</code> (append): the old lines stay.</p><p><strong>Example 1: one line for each run</strong></p>"
},
{
"c": "import json\n\nruns = [\n    {\"rate\": 0.01, \"epochs\": 20, \"augment\": False, \"val_accuracy\": 0.82},\n    {\"rate\": 0.003, \"epochs\": 20, \"augment\": False, \"val_accuracy\": 0.86},\n    {\"rate\": 0.003, \"epochs\": 20, \"augment\": True, \"val_accuracy\": 0.93},\n]\nfor run in runs:\n    with open(\"runs.jsonl\", \"a\") as f:\n        f.write(json.dumps(run) + \"\\n\")\n\nprint(open(\"runs.jsonl\").read())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>{&quot;rate&quot;: 0.01, &quot;epochs&quot;: 20, &quot;augment&quot;: false, &quot;val_accuracy&quot;: 0.82}\n{&quot;rate&quot;: 0.003, &quot;epochs&quot;: 20, &quot;augment&quot;: false, &quot;val_accuracy&quot;: 0.86}\n{&quot;rate&quot;: 0.003, &quot;epochs&quot;: 20, &quot;augment&quot;: true, &quot;val_accuracy&quot;: 0.93}</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>json.dumps(run)</code> changes the dict into a text, and <code>&quot;\\n&quot;</code> goes to the next line.</li><li><code>&quot;a&quot;</code> adds at the end, so the old runs stay.</li><li><code>False</code> of Python becomes <code>false</code> in JSON.</li></ul><h3>Read them with Pandas</h3><p><strong>Example 2: the best run on top</strong></p>"
},
{
"c": "import json\nimport pandas as pd\n\nrows = [{\"rate\": 0.01, \"augment\": False, \"val_accuracy\": 0.82}, {\"rate\": 0.003, \"augment\": True, \"val_accuracy\": 0.93}]\nwith open(\"runs.jsonl\", \"w\") as f:\n    f.writelines(json.dumps(r) + \"\\n\" for r in rows)\n\ntable = pd.read_json(\"runs.jsonl\", lines=True)\nprint(table.sort_values(\"val_accuracy\", ascending=False))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>    rate  augment  val_accuracy\n1  0.003     True          0.93\n0  0.010    False          0.82</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>lines=True</code> says: there is one JSON on each line.</li><li><code>ascending=False</code> sorts from big to small, so 0.93 comes first.</li><li>The numbers 1 and 0 on the left are the old positions of the rows.</li></ul><h3>Change one thing at a time</h3><p>If you change the rate <strong>and</strong> the augmentation, and the score goes up, you do not know why. And before you say \"better\", try 3 seeds: with a small validation part, the score can move by several points by luck.</p><h3>Tools</h3><p><strong>TensorBoard</strong>, <strong>MLflow</strong> and <strong>Weights &amp; Biases</strong> do the same thing with a web page and charts. The idea is the same: settings, results, files. Start with a simple file, and take a tool when you need one.</p>"
}
],
"begin": "import pandas as pd\n\nruns = pd.DataFrame({\n    \"rate\": [0.003, 0.003, 0.003, 0.01, 0.01, 0.01],\n    \"seed\": [0, 1, 2, 0, 1, 2],\n    \"val_accuracy\": [0.93, 0.89, 0.92, 0.91, 0.87, 0.89],\n})\n\n# write your code here\n",
"solved": [
{
"h": "<p>Two settings, three seeds each. Which one is better, and are you sure?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Group the runs</strong> by setting.</li><li><strong>Compute the mean and the std</strong> of each group.</li><li><strong>Compare the difference</strong> of the means with the std. If the difference is smaller than the std, you are not sure.</li><li><strong>Here:</strong> 0.913 and 0.890 with a std near 0.02. The first one looks better, but it needs more runs.</li></ol>"
}
],
"solution": [
{
"c": "# Pandas, for the tables\nimport pandas as pd\n\n# one row for each training\nruns = pd.DataFrame({\n    \"rate\": [0.003, 0.003, 0.003, 0.01, 0.01, 0.01],\n    \"seed\": [0, 1, 2, 0, 1, 2],\n    \"val_accuracy\": [0.93, 0.89, 0.92, 0.91, 0.87, 0.89],\n})\n# for each rate: mean, std and number of runs. Compare the difference with the std\nprint(runs.groupby(\"rate\")[\"val_accuracy\"].agg([\"mean\", \"std\", \"count\"]).round(3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>        mean    std  count\nrate\n0.003  0.913  0.021      3\n0.010  0.890  0.020      3</pre></div></div>"
}
],
"starter": "import json\nfrom datetime import datetime\n\ndef log_run(path, settings, results):\n    pass\n\ndef read_runs(path):\n    pass\n\ndef best_run(path, name):\n    pass\n\n\nlog_run(\"runs.jsonl\", {\"rate\": 0.01, \"seed\": 0}, {\"val_accuracy\": 0.82})\nprint(read_runs(\"runs.jsonl\"))\n",
"tests": "import json, os\nif os.path.exists(\"zz.jsonl\"): os.remove(\"zz.jsonl\")\nr = read_runs(\"zz.jsonl\")\nassert r == [], f\"For a file that does not exist, read_runs should return an empty list. You have {r}.\"\nassert best_run(\"zz.jsonl\", \"acc\") is None, \"Without any run, best_run should return None.\"\nlog_run(\"zz.jsonl\", {\"rate\": .01}, {\"acc\": .8})\nassert os.path.exists(\"zz.jsonl\"), \"log_run does not create the file.\"\nlog_run(\"zz.jsonl\", {\"rate\": .003, \"augment\": True}, {\"acc\": .95, \"loss\": .2}); log_run(\"zz.jsonl\", {\"rate\": .1}, {\"loss\": 9.}); log_run(\"zz.jsonl\", {\"rate\": .03}, {\"acc\": .9})\nlines = open(\"zz.jsonl\").read().strip().split(\"\\n\")\nassert len(lines) == 4, f\"After 4 runs, the file should have 4 lines. It has {len(lines)}. Open it with \\\"a\\\", and write one line per run.\"\nd = [json.loads(l) for l in lines]\nassert all(set(x) >= {\"time\", \"settings\", \"results\"} for x in d), \"Each line needs the keys time, settings and results.\"\nassert d[1][\"settings\"] == {\"rate\": .003, \"augment\": True} and d[1][\"results\"] == {\"acc\": .95, \"loss\": .2}, \"The settings or the results are not saved correctly.\"\nassert isinstance(d[0][\"time\"], str) and any(c.isdigit() for c in d[0][\"time\"]), \"time should be a text with the date and the hour.\"\nr = read_runs(\"zz.jsonl\")\nassert isinstance(r, list) and len(r) == 4 and r[3][\"settings\"][\"rate\"] == .03, \"read_runs should return the 4 runs, in the order of the file.\"\nb = best_run(\"zz.jsonl\", \"acc\")\nassert b is not None and b[\"settings\"].get(\"rate\") == .003, \"best_run should find the run with the biggest acc: the one with the rate 0.003.\"\nassert best_run(\"zz.jsonl\", \"loss\")[\"settings\"][\"rate\"] == .1, \"Use the name that you receive.\"\nassert best_run(\"zz.jsonl\", \"nothing\") is None, \"If no run has this result, return None.\"\nos.remove(\"zz.jsonl\")\n",
"practice": [
{
"h": "<ol><li><code>log_run(path, settings, results)</code> adds <strong>one line</strong> at the end of the file: a JSON object with the keys <code>&quot;time&quot;</code>, <code>&quot;settings&quot;</code> and <code>&quot;results&quot;</code>. <code>time</code> is a text with the date and the hour. If the file does not exist, it is created.</li><li><code>read_runs(path)</code> returns the list of all the runs (dicts). If the file does not exist, it returns an empty list.</li><li><code>best_run(path, name)</code> returns the run with the biggest <code>results[name]</code>. Ignore the runs that do not have this result. If there is no run, return <code>None</code>.</li></ol>"
}
],
"hints": [
"<code>datetime.now().isoformat(timespec=&quot;seconds&quot;)</code> gives a text like 2027-03-20T18:05:12.",
"<code>os.path.exists(path)</code>, or catch the <code>FileNotFoundError</code>.",
"<code>max(good, key=lambda run: run[&quot;results&quot;][name])</code>, after you kept only the runs that have this name."
],
"quiz": [
{
"q": "Why do you save all the settings of a run?",
"right": "to do the same run again",
"wrong": [
"to make it faster",
"to hide the bad runs"
],
"see": 0,
"why": "Settings, results, time and weights: by program, and not by hand."
},
{
"q": "You change the rate and the augmentation, and the score goes up. What do you know?",
"right": "not which change helped",
"wrong": [
"the rate was the reason",
"both changes are good"
],
"see": 3,
"why": "Change one thing at a time."
},
{
"q": "Two runs have 91% and 92%. What do you do before you say \"better\"?",
"right": "try several seeds",
"wrong": [
"keep the second one",
"round the numbers"
],
"see": 3,
"why": "With a small validation part, the score moves by luck."
}
],
"summary": [
{
"h": "<p>For each run, save the settings and the result, by program. Else you cannot repeat your best run.</p><h3>What to remember</h3><ul><li>Save: settings, seed, scores, time, weights.</li><li>Change only one thing at a time, or you do not know what helped.</li><li>A small difference can be luck. Try several seeds.</li></ul>"
}
]
},
"Leaffliction::Working with real data::Transfer learning": {
"level": 3,
"overview": [
{
"h": "<p><strong>Transfer learning</strong> means: take a network that was already trained on another task, and use it for yours.</p><p>The first layers find borders, colors and circles. This is useful for almost every image, so you do not need to learn it again. You only train the last layer.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>To train a big network from zero, you need hundreds of thousands of photos and days of GPU. You have maybe 1000 leaves and one computer.</p><p>Think of a person who already speaks French and starts Spanish. This person does not learn again what a verb is. In the same way, a network that knows 1000 kinds of objects already knows borders, colors and circles. It must only learn your new names.</p><h3>In real life</h3><p>People take a network trained on <strong>ImageNet</strong>: more than one million photos, 1000 classes. With <code>torchvision</code>, on your computer:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>from torchvision import models\n\nweights = models.ResNet18_Weights.DEFAULT\nmodel = models.resnet18(weights=weights)      # downloads about 45 MB, one time\nfor p in model.parameters():\n    p.requires_grad = False                    # freeze everything\nmodel.fc = nn.Linear(model.fc.in_features, 8)  # a new last layer for your 8 classes</pre></div></div>"
},
{
"h": "<p>This page cannot download ResNet. So it has its own small pretrained network. It learned to recognize 6 kinds of <strong>drawings</strong>: blots, crosses, dots, plain, rings and stripes. It never saw a leaf.</p><p><strong>Example 1: look at the model that we borrow</strong></p>"
},
{
"c": "from pretrained import KINDS, small_net\n\nmodel = small_net()\nprint(model)\nprint(KINDS)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>SmallNet(\n  (features): Sequential(\n    (0): Conv2d(3, 8, kernel_size=(3, 3), stride=(1, 1), padding=(1, 1))\n    (1): BatchNorm2d(8, eps=1e-05, momentum=0.1, affine=True, track_running_stats=True)\n    (2): ReLU()\n    (3): MaxPool2d(kernel_size=2, stride=2, padding=0, dilation=1, ceil_mode=False)\n    (4): Conv2d(8, 16, kernel_size=(3, 3), stride=(1, 1), padding=(1, 1))\n    (5): BatchNorm2d(16, eps=1e-05, momentum=0.1, affine=True, track_running_stats=True)\n    (6): ReLU()\n    (7): MaxPool2d(kernel_size=2, stride=2, padding=0, dilation=1, ceil_mode=False)\n    (8): Conv2d(16, 32, kernel_size=(3, 3), stride=(1, 1), padding=(1, 1))\n    (9): BatchNorm2d(32, eps=1e-05, momentum=0.1, affine=True, track_running_stats=True)\n    (10): ReLU()\n    (11): MaxPool2d(kernel_size=2, stride=2, padding=0, dilation=1, ceil_mode=False)\n  )\n  (fc): Linear(in_features=32, out_features=6, bias=True)\n)\n[&#x27;blots&#x27;, &#x27;crosses&#x27;, &#x27;dots&#x27;, &#x27;plain&#x27;, &#x27;rings&#x27;, &#x27;stripes&#x27;]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>features</code> is the part that finds the forms. We keep it.</li><li>The last layer, <code>fc</code>, chooses between the kinds of drawings. We will replace it.</li><li><code>KINDS</code> has the names of these drawings.</li></ul><p>Like in ResNet, the last layer is called <code>fc</code>.</p><h3>Three steps</h3><ol><li><strong>Freeze</strong> the old weights: <code>requires_grad = False</code>. They get no gradient, so the optimizer does not change them.</li><li><strong>Replace the last layer.</strong> The new one has your number of classes, and random weights.</li><li><strong>Train only the new layer.</strong></li></ol><p><strong>Example 2: freeze, then replace the last layer</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\nfrom pretrained import small_net\n\nmodel = small_net()\nfor p in model.parameters():\n    p.requires_grad = False\nmodel.fc = nn.Linear(model.fc.in_features, 4)\ntrainable = sum(p.numel() for p in model.parameters() if p.requires_grad)\ntotal = sum(p.numel() for p in model.parameters())\nprint(f\"we train {trainable} of {total} numbers\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>we train 132 of 6276 numbers</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>requires_grad = False</code> freezes a weight: the training does not change it.</li><li><code>in_features</code> is the number of inputs of the old layer: 32. So the new one has 32 × 4 + 4 = 132 numbers.</li><li>We train only 132 numbers of 6276.</li></ul><p>The new layer has <code>requires_grad = True</code> by default. So freeze first, then replace.</p><h3>Prepare the photos in the same way</h3><p>Use the same size, the same order of the channels and the same normalization as in the first training. For ImageNet: RGB, mean <code>[0.485, 0.456, 0.406]</code> and std <code>[0.229, 0.224, 0.225]</code>. If you forget this, the network receives numbers that it does not know.</p><h3>The trap of the batch norm</h3><p>A frozen batch norm still changes its running mean in training mode: these are not parameters. To freeze it completely, keep the frozen part in <code>eval()</code> mode.</p><h3>When do you use it?</h3><p>Almost always, when you work with images or text. The question is how much of the network you train:</p><div class=\"scroll\"><table><tr><th>Your data</th><th>What to do</th></tr><tr><td>few images, normal photos</td><td>freeze everything, and train only the last layer</td></tr><tr><td>some thousands of images</td><td>train the last layer first, then the last blocks too (next lesson)</td></tr><tr><td>very different images, for example from a microscope</td><td>train more layers, because the old ones help less</td></tr><tr><td>millions of images and many GPUs</td><td>you can start from zero</td></tr></table></div><p>Look at your subject before you use it. Some projects ask you to build the network yourself.</p>"
}
],
"begin": "import numpy as np\nimport torch\nfrom torch import nn\nfrom leaf_tools import accuracy, load_folder, train\nfrom pretrained import small_net\n\nX, y, names = load_folder(\"leaves\", 32)\nrng = np.random.default_rng(0)\n\n# write your code here\n",
"solved": [
{
"h": "<p>You have only 5 photos per class. Compare: training from zero, and the pretrained network with a new last layer.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Choose 5 photos per class</strong> for the training. All the others are for the test.</li><li><strong>From zero:</strong> the same architecture with random weights.</li><li><strong>Transfer:</strong> pretrained, frozen, new last layer.</li><li><strong>The same training</strong> for the two, only the learning rate is different: one layer alone can take bigger steps.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\nfrom leaf_tools import accuracy, load_folder, train\nfrom pretrained import small_net\n\n# the photos as tensors\nX, y, names = load_folder(\"leaves\", 32)\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# 5 random photos of each class\nfew = np.concatenate([rng.permutation(np.flatnonzero(y.numpy() == c))[:5] for c in range(4)])\n# all the other photos, for the test\nothers = np.setdiff1d(np.arange(len(y)), few)\n# arrays into tensors\nfew, others = torch.tensor(few), torch.tensor(others)\n\n# the two ways\nfor name in (\"from zero\", \"transfer\"):\n    # the same start for both\n    torch.manual_seed(0)\n    # with the learned weights, or with random ones\n    model = small_net(weights=name == \"transfer\")\n    # only for the transfer\n    if name == \"transfer\":\n        # take all the weights\n        for p in model.parameters():\n            # they do not change any more\n            p.requires_grad = False\n    # a new last layer for our 4 classes\n    model.fc = nn.Linear(32, 4)\n    # train it, each way with a rate that fits\n    train(model, X[few], y[few], epochs=100, rate=0.03 if name == \"transfer\" else 0.003, freeze_norm=name == \"transfer\")\n    # compare on the photos that it never saw\n    print(f\"{name:10} accuracy on {len(others)} other photos: {accuracy(model, X[others], y[others]):.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>from zero  accuracy on 120 other photos: 0.48\ntransfer   accuracy on 120 other photos: 0.79</pre></div></div>"
}
],
"starter": "import torch\nfrom torch import nn\nfrom pretrained import small_net\n\ndef make_model(classes):\n    pass\n\ndef trainable(model):\n    pass\n\ndef train_head(model, X, y, steps=100, rate=0.02):\n    pass\n\n\nmodel = make_model(4)\nprint(model)\n",
"tests": "import torch\nfrom torch import nn\nfrom pretrained import small_net\nfrom leaf_tools import load_folder, accuracy\ntorch.manual_seed(0)\nm = make_model(4)\nassert m is not None, \"make_model returns nothing yet.\"\nassert isinstance(m.fc, nn.Linear) and m.fc.in_features == 32 and m.fc.out_features == 4, \"The last layer fc should be a Linear layer with 32 inputs and 4 outputs.\"\nassert all(torch.equal(a, b) for a, b in zip(m.features.state_dict().values(), small_net().features.state_dict().values())), \"The first layers do not have the pretrained weights. Use small_net() with its weights.\"\nassert not any(p.requires_grad for p in m.features.parameters()), \"The parameters of model.features should be frozen: requires_grad = False.\"\nassert all(p.requires_grad for p in m.fc.parameters()), \"The new last layer cannot learn. Freeze first, then replace fc.\"\nassert make_model(8).fc.out_features == 8, \"Use the number of classes that you receive.\"\nn = trainable(m)\nassert n == 132, f\"32 × 4 + 4 = 132 parameters can learn, but trainable returns {n}.\"\nX, y, names = load_folder(\"leaves\", 32); X, y = X[::2], y[::2]\nbefore = {k: v.clone() for k, v in m.state_dict().items()}\nl = train_head(m, X, y, 100, .02)\nassert l is not None, \"train_head returns nothing yet.\"\nassert isinstance(l, float), \"Return the last loss as a Python float: loss.item().\"\nafter = m.state_dict()\nassert not torch.equal(before[\"fc.weight\"], after[\"fc.weight\"]), \"The last layer did not change. Did you call step()?\"\nbad = [k for k in before if k.startswith(\"features\") and not torch.equal(before[k], after[k])]\nassert not bad, f\"The frozen part changed: {bad[0]}. The batch norm must stay in evaluation mode during this training.\" if \"running\" in bad[0] or \"tracked\" in bad[0] else f\"The frozen part changed: {bad[0]}.\"\nassert l < .75, f\"The last loss is still {l:.2f}. After 100 steps it should be under 0.75. Check zero_grad, backward and step.\"\nassert accuracy(m, X, y) > .7, \"The accuracy on the training photos should be more than 0.7.\"\n",
"practice": [
{
"h": "<ol><li><code>make_model(classes)</code> returns the pretrained network, ready for your task: everything frozen, and a new <code>fc</code> with this number of classes, which can learn.</li><li><code>trainable(model)</code> returns the number of parameters that can learn.</li><li><code>train_head(model, X, y, steps, rate)</code> trains only the new layer with Adam and cross-entropy, on all the images at once. It returns the last loss (float). Nothing in the frozen part may change, <strong>not even the running means</strong> of the batch norm.</li></ol>"
}
],
"hints": [
"<code>for p in model.parameters(): p.requires_grad = False</code>, and only then <code>model.fc = nn.Linear(...)</code>.",
"Give only the last layer to the optimizer: <code>torch.optim.Adam(model.fc.parameters(), lr=rate)</code>.",
"Call <code>model.eval()</code> before the loop. The gradients still work in this mode."
],
"quiz": [
{
"q": "What do you do first?",
"right": "freeze the old weights",
"wrong": [
"replace the first layer",
"train everything with a big rate"
],
"see": 2,
"why": "Then replace the last layer, and train only this one."
},
{
"q": "Why does a network trained on other photos help for leaves?",
"right": "borders, colors and circles are useful everywhere",
"wrong": [
"it already knows the diseases",
"it has fewer layers"
],
"see": 1,
"why": "You do not need to learn them again."
},
{
"q": "How do you prepare your photos?",
"right": "exactly like in the first training",
"wrong": [
"as you like",
"without any normalization"
],
"see": 3,
"why": "Else the network receives numbers that it does not know."
}
],
"summary": [
{
"h": "<p>Take a network that already learned on many photos, and train only a new last layer for your task.</p><h3>What to remember</h3><ul><li>Borders, colors and circles are useful for almost every image.</li><li>Freeze the old weights, replace the last layer, and train it.</li><li>Prepare your photos exactly like in the first training: same size, same mean, same std.</li></ul>"
}
]
},
"Leaffliction::Working with real data::Fine-tuning a pretrained model": {
"level": 2,
"overview": [
{
"h": "<p><strong>Fine-tuning</strong> is the next step after transfer learning. You unfreeze some or all of the old layers, and you train them a little too, with a <strong>small learning rate</strong>.</p><p>The network keeps what it knows, and adapts it to your photos.</p>"
}
],
"course": [
{
"h": "<h3>The order matters</h3><ol><li><strong>First, only the new layer.</strong> Its weights are random, so its first gradients are big. If the old layers can move now, these gradients destroy them.</li><li><strong>Then unfreeze</strong> the last layers, or everything.</li><li><strong>Train with a small rate.</strong> You want to adjust, not to start again.</li></ol><h3>Which layers?</h3><p>The first layers find borders and colors: useful everywhere. The last layers are more special to the old task. So we often unfreeze <strong>from the end</strong>.</p><div class=\"scroll\"><table><tr><th>Your data</th><th>What to do</th></tr><tr><td>few photos, similar task</td><td>only the last layer</td></tr><tr><td>few photos, very different task</td><td>the last layer, and strong augmentation</td></tr><tr><td>many photos, similar task</td><td>fine-tune everything, small rate</td></tr><tr><td>many photos, very different task</td><td>fine-tune everything, or train from zero</td></tr></table></div><h3>Two learning rates</h3><p>PyTorch optimizers accept <strong>groups</strong> of parameters. Each group has its own rate:</p><p><strong>Example: two learning rates</strong></p>"
},
{
"c": "import torch\nfrom pretrained import small_net\n\nmodel = small_net()\noptimizer = torch.optim.Adam([\n    {\"params\": model.features.parameters(), \"lr\": 0.0003},\n    {\"params\": model.fc.parameters(), \"lr\": 0.003},\n])\nfor group in optimizer.param_groups:\n    print(group[\"lr\"], sum(p.numel() for p in group[\"params\"]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>0.0003 6144\n0.003 198</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The old layers move slowly, with 0.0003, because they already know something.</li><li>The last layer moves 10 times faster, with 0.003.</li><li>The print shows the rate of each group, and how many numbers it has.</li></ul><p>Common: a rate 10 times smaller for the old layers.</p><h3>Keep the batch norm calm</h3><p>With small batches, keep the batch norm layers in <code>eval()</code> mode during the fine-tuning. Their running means come from a very big dataset. Your 16 photos would only add noise.</p><h3>Slow down at the end</h3><p>A smaller rate in the last epochs gives a more stable result. In PyTorch, a <strong>scheduler</strong> does this for you, for example <code>torch.optim.lr_scheduler.CosineAnnealingLR</code>. By hand, it is one line: <code>group[&quot;lr&quot;] /= 6</code>.</p>"
}
],
"begin": "import torch\nfrom torch import nn\nfrom leaf_tools import accuracy, load_folder, split, train\nfrom pretrained import small_net\n\ntorch.manual_seed(0)\nX, y, names = load_folder(\"leaves\", 32)\ntraining, validation = split(y, part=0.4)\n\n# write your code here\n",
"solved": [
{
"h": "<p>Compare on the leaves: only the new layer, then fine-tuning of everything.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Phase 1:</strong> frozen network, train <code>fc</code>. Measure.</li><li><strong>Phase 2:</strong> unfreeze everything, small rate, batch norm in eval mode. Measure again.</li><li><strong>Look at the validation photos,</strong> not at the training photos.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\nfrom leaf_tools import accuracy, load_folder, split, train\nfrom pretrained import small_net\n\n# the same random numbers each time\ntorch.manual_seed(0)\n# the photos as tensors\nX, y, names = load_folder(\"leaves\", 32)\n# cut the photos in two parts\ntraining, validation = split(y, part=0.4)\n# the pretrained network, with all its weights fixed\nmodel = small_net().requires_grad_(False)\n# a new last layer, this one can learn\nmodel.fc = nn.Linear(32, 4)\n# train only this layer\ntrain(model, X[training], y[training], epochs=25, rate=0.02, freeze_norm=True)\n# the first result\nprint(\"only the last layer:\", round(accuracy(model, X[validation], y[validation]), 3))\n\n# now all the weights can learn\nmodel.requires_grad_(True)\n# train again, with a rate 10 times smaller, to protect what it knows\ntrain(model, X[training], y[training], epochs=25, rate=0.002, freeze_norm=True)\n# compare with the first result\nprint(\"after fine-tuning:  \", round(accuracy(model, X[validation], y[validation]), 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>only the last layer: 0.855\nafter fine-tuning:   0.909</pre></div></div>"
}
],
"starter": "import torch\nfrom torch import nn\nfrom pretrained import small_net\n\ndef unfreeze_last(model, n):\n    pass\n\ndef make_optimizer(model, body_rate, head_rate):\n    pass\n\ndef fine_tune(model, X, y, optimizer, epochs, batch=16, seed=0):\n    pass\n\n\nmodel = small_net()\nmodel.fc = nn.Linear(32, 4)\nunfreeze_last(model, 4)\nprint([p.requires_grad for p in model.parameters()])\nprint(make_optimizer(model, 0.0003, 0.003))\n",
"tests": "import torch\nfrom torch import nn\nfrom pretrained import small_net\nfrom leaf_tools import load_folder\ntorch.manual_seed(0)\ndef new():\n    m = small_net(); m.fc = nn.Linear(32, 4); return m\nm = new(); unfreeze_last(m, 4)\nf = [any(p.requires_grad for p in l.parameters()) for l in m.features]\nassert not any(f[:8]), \"With n = 4, only the last 4 layers of features and fc can learn. Some earlier layers are not frozen.\"\nassert f[8] and f[9], \"With n = 4, the last 4 layers of features should be unfrozen.\"\nassert all(p.requires_grad for p in m.fc.parameters()), \"fc should always be able to learn.\"\nunfreeze_last(m, 0)\nassert not any(p.requires_grad for p in m.features.parameters()), \"With n = 0, features should be completely frozen. Attention: features[-0:] is the full list!\"\nassert all(p.requires_grad for p in m.fc.parameters()), \"With n = 0, fc should still be able to learn.\"\no = make_optimizer(m, .0003, .003)\nassert o is not None, \"make_optimizer returns nothing yet.\"\nassert isinstance(o, torch.optim.Adam), \"Use torch.optim.Adam.\"\nassert len(o.param_groups) == 1 and o.param_groups[0][\"lr\"] == .003, \"When features is frozen, make only one group, for fc, with head_rate.\"\nunfreeze_last(m, 12); o = make_optimizer(m, .0003, .003)\nassert all(p.requires_grad for p in m.parameters()), \"With n = 12, everything should be able to learn.\"\nassert [g[\"lr\"] for g in o.param_groups] == [.0003, .003], f\"The two groups should have the rates 0.0003 and 0.003, in this order. You have {[g['lr'] for g in o.param_groups]}.\"\nassert [sum(p.numel() for p in g[\"params\"]) for g in o.param_groups] == [sum(p.numel() for p in m.features.parameters()), 132], \"The first group should contain the parameters of features, the second those of fc.\"\nunfreeze_last(m, 4)\nassert sum(p.numel() for p in make_optimizer(m, 1e-3, 1e-2).param_groups[0][\"params\"]) == 4640 + 64, \"Put only the parameters that can learn in the first group.\"\nX, y, _ = load_folder(\"leaves\", 32); X, y = X[::2], y[::2]\nm = new(); unfreeze_last(m, 4); before = {k: v.clone() for k, v in m.state_dict().items()}\nsizes = []; h = m.fc.register_forward_hook(lambda a, i, o: sizes.append(len(o)))\nr = fine_tune(m, X, y, make_optimizer(m, .002, .01), 12)\nh.remove()\nassert r is not None, \"fine_tune returns nothing yet.\"\nassert len(r) == 12 and all(isinstance(v, float) for v in r), \"Return one mean loss per epoch, as Python floats.\"\nassert sum(sizes) == 12 * 70 and max(sizes) == 16, f\"Each epoch should use each of the 70 images once, in batches of 16. I counted {sum(sizes)} images in 12 epochs.\"\na = m.state_dict()\nassert all(torch.equal(before[k], a[k]) for k in a if \"running\" in k), \"The running means of the batch norm changed. Keep these layers in evaluation mode.\"\nassert torch.equal(before[\"features.0.weight\"], a[\"features.0.weight\"]), \"A frozen layer changed.\"\nassert not torch.equal(before[\"features.8.weight\"], a[\"features.8.weight\"]), \"The unfrozen layers of features did not change.\"\nassert .5 < r[0] < 3, f\"The first mean loss should be between 0.5 and 3, but it is {r[0]:.2f}. Is it the mean?\"\nassert r[-1] < r[0] * .65, f\"The loss should go down clearly. It goes from {r[0]:.2f} to {r[-1]:.2f}.\"\n",
"practice": [
{
"h": "<p><code>model</code> is a network like <code>small_net()</code>: <code>model.features</code> is a <code>Sequential</code> of 12 layers, and <code>model.fc</code> is the last layer.</p><ol><li><code>unfreeze_last(model, n)</code>: freeze everything, then unfreeze <code>fc</code> and the <strong>last n layers</strong> of <code>features</code>. With n = 0, only <code>fc</code> can learn.</li><li><code>make_optimizer(model, body_rate, head_rate)</code>: an Adam optimizer with two groups. The first group contains the parameters of <code>features</code> that can learn, the second the parameters of <code>fc</code>. If nothing can learn in <code>features</code>, make only one group.</li><li><code>fine_tune(model, X, y, optimizer, epochs, batch=16, seed=0)</code>: the training loop, with shuffled batches. The batch norm layers stay in evaluation mode. Return the list of the mean losses.</li></ol>"
}
],
"hints": [
"<code>layers = list(model.features)</code>, then the last n are <code>layers[len(layers) - n:]</code>. This also works with n = 0.",
"<code>model.requires_grad_(False)</code> freezes everything at once. It works for one layer too.",
"<code>model.eval()</code> before the loop is enough here, because this network has no dropout."
],
"quiz": [
{
"q": "Why do you train only the new layer first?",
"right": "its big first gradients would destroy the old layers",
"wrong": [
"the old layers have no weights",
"the new layer is slower"
],
"see": 0,
"why": "Its weights are random at the start."
},
{
"q": "Which learning rate do the old layers get?",
"right": "a smaller one than the new layer",
"wrong": [
"a bigger one",
"the same one"
],
"see": 2,
"why": "Often 10 times smaller: adjust, and do not start again."
},
{
"q": "You have few photos, and your task is similar to the old one. What do you train?",
"right": "only the last layer",
"wrong": [
"everything from zero",
"only the first layer"
],
"see": 1,
"why": "With many photos, you can fine-tune everything."
}
],
"summary": [
{
"h": "<p>After the new layer is trained, unfreeze some old layers and train them a little, with a small learning rate.</p><h3>What to remember</h3><ul><li>First the new layer alone. Its big first gradients would destroy the old weights.</li><li>The old layers get a rate about 10 times smaller.</li><li>Few photos: train only the last layer. Many photos: you can train more layers.</li></ul>"
}
]
},
"Leaffliction::Working with real data::Grad-CAM: see what the model looks at": {
"level": 1,
"overview": [
{
"h": "<p><strong>Grad-CAM</strong> makes a heatmap: which parts of the photo were important for this answer? Hot zones pushed the network to its decision.</p><p>It is a check of quality. If your model looks at the background and not at the spots, it learned the wrong thing, even with 95% accuracy.</p>"
}
],
"course": [
{
"h": "<h3>A famous problem</h3><p>A network separated wolves from dogs very well. Then people looked at the heatmaps: it only looked at the <strong>snow</strong> behind the wolves. In your dataset, a disease photographed always on the same table gives the same problem.</p><h3>The idea</h3><p>The last convolution layer still knows <strong>where</strong> things are, and it already knows <strong>what</strong> they are. For each of its maps, ask: \"if this map becomes stronger, how much does the score of the class go up?\" This is a gradient.</p><ol><li>Forward, and keep the last maps A: (channels, height, width).</li><li>Backward from the <strong>score of one class</strong>, and take the gradient of A.</li><li>The mean of the gradient over each map gives its importance: one weight per map.</li><li>Add the maps, multiplied by their weights.</li><li>ReLU: keep only what pushes <strong>for</strong> the class.</li><li>Divide by the maximum, and resize to the size of the photo.</li></ol><h3>The gradient of a layer in the middle</h3><p>PyTorch does not keep it, to save memory. Ask for it with <code>retain_grad()</code>:</p><p><strong>Example 1: keep a gradient in the middle</strong></p>"
},
{
"c": "import torch\n\nx = torch.tensor([2.0], requires_grad=True)\nmiddle = x * 3\nmiddle.retain_grad()\n(middle ** 2).sum().backward()\nprint(\"gradient of the middle:\", middle.grad)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>gradient of the middle: tensor([12.])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>middle</code> is 2 × 3 = 6, and then we take its square.</li><li>Without <code>retain_grad()</code>, PyTorch would throw this gradient away.</li><li>The slope of middle² is 2 × 6 = 12.</li></ul><h3>On a leaf</h3><p><strong>Example 2: where does the model look?</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\nimport torch\nfrom torch import nn\nfrom leaf_tools import load_folder, train\nfrom pretrained import small_net\n\ntorch.manual_seed(0)\nX, y, names = load_folder(\"leaves\", 32)\nmodel = small_net().requires_grad_(False)\nmodel.fc = nn.Linear(32, 4)\ntrain(model, X, y, epochs=15, rate=0.02, freeze_norm=True)\nmodel.requires_grad_(True)\ntrain(model, X, y, epochs=15, rate=0.002, freeze_norm=True)\nmodel.eval()\n\nfigure, axes = plt.subplots(2, 4, figsize=(11, 5.6))\nfor column, label in enumerate([0, 0, 2, 3]):\n    photo = X[y == label][column + 1]\n    maps = model.features[:-1](photo.unsqueeze(0))\n    maps.retain_grad()\n    scores = model.fc(model.features[-1](maps).mean(dim=(2, 3)))\n    scores[0, label].backward()\n    weights = maps.grad.mean(dim=(2, 3), keepdim=True)\n    heat = torch.relu((weights * maps).sum(dim=1))[0].detach()\n    heat = cv2.resize((heat / (heat.max() + 1e-8)).numpy(), (32, 32))\n    axes[0, column].imshow(photo.permute(1, 2, 0))\n    axes[0, column].set_title(names[label])\n    axes[1, column].imshow(photo.permute(1, 2, 0))\n    axes[1, column].imshow(heat, cmap=\"jet\", alpha=0.5)\nfor ax in axes.flat:\n    ax.axis(\"off\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/grad-cam-see-what-the-model-looks-at-2.png\" width=\"959\" height=\"507\" alt=\"where does the model look?\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We train the last layer, then the full model. After that, we look at four photos.</li><li><code>scores[0, label].backward()</code> asks: which parts of the maps push this class up?</li><li><code>heat</code> is one picture of the important places. We divide by its maximum to have values from 0 to 1.</li><li><code>alpha=0.5</code> puts it half transparent over the photo. Red is where the model looks the most.</li></ul><p>The heatmap has only 8 × 8 values, so it is not precise. It says \"around here\", not \"this pixel\".</p><p>In the first three photos, the hot zone is on the spots. In the last one, a part of the heat is on the background, over the leaf. This is exactly what you want to find: here, the answer can be right for a bad reason.</p><h3>How to use it</h3><ul><li>Look at <strong>wrong</strong> answers first. They teach you the most.</li><li>Look at the heatmap for the class that the model chose, and for the right class.</li><li>It is an indication, not a proof. A good heatmap does not mean that the model is good.</li></ul>"
}
],
"begin": "import torch\n\nmaps = torch.tensor([[[4., 0], [0, 0]], [[0, 0], [0, 3]]])\ngradients = torch.stack([torch.full((2, 2), 0.5), torch.full((2, 2), -1.0)])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Two maps of 2 × 2, and their gradients. Calculate the heatmap by hand.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>map 1:  4 0     gradient 1:  0.5  0.5\n        0 0                  0.5  0.5\nmap 2:  0 0     gradient 2: -1   -1\n        0 3                 -1   -1</pre></div></div>"
}
],
"plan": [
{
"h": "<ol><li><strong>Weights:</strong> the means of the gradients: 0.5 and −1.</li><li><strong>Add:</strong> 0.5 × map 1 + (−1) × map 2 gives 2 at the top left, −3 at the bottom right, and 0 for the others.</li><li><strong>ReLU:</strong> the −3 becomes 0. Map 2 speaks <strong>against</strong> the class.</li><li><strong>Divide by the maximum:</strong> the top left gets 1.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n\n# the two maps\nmaps = torch.tensor([[[4., 0], [0, 0]], [[0, 0], [0, 3]]])\n# their gradients\ngradients = torch.stack([torch.full((2, 2), 0.5), torch.full((2, 2), -1.0)])\n# the mean gradient of each map is its weight: 0.5 and −1\nweights = gradients.mean(dim=(1, 2), keepdim=True)\n# weight × map, add them, and relu removes the negative places\nheat = torch.relu((weights * maps).sum(dim=0))\n# divide by the max, so the result is between 0 and 1\nprint(heat / heat.max())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>tensor([[1., 0.],\n        [0., 0.]])</pre></div></div>"
}
],
"starter": "import cv2\nimport numpy as np\nimport torch\n\ndef grad_cam(features, head, photo, label):\n    pass\n\n\nfrom pretrained import small_net\nfrom leaf_tools import load_folder\n\nX, y, names = load_folder(\"leaves\", 32)\nmodel = small_net().eval()\nhead = lambda maps: model.fc(maps.mean(dim=(2, 3)))\nprint(grad_cam(model.features, head, X[0], 4))\n",
"tests": "import numpy as np, torch, cv2\nfrom torch import nn\nclass Two(nn.Module):\n    def forward(self, x): return torch.cat([x[:, :1], x[:, 1:2]], 1)[:, :, ::4, ::4] * 1.\nclass Head(nn.Module):\n    def __init__(self):\n        super().__init__(); self.fc = nn.Linear(2, 3)\n        with torch.no_grad(): self.fc.weight.copy_(torch.tensor([[2., -1.], [-1., 1.], [-1., -1.]])); self.fc.bias.zero_()\n    def forward(self, m): return self.fc(m.mean((2, 3)))\nf, h = Two().eval(), Head().eval()\np = torch.zeros(3, 16, 16); p[0, 0:4, 0:4] = 1.; p[1, 12:, 12:] = .5\nwith torch.no_grad(): p2 = p.clone()\np2.requires_grad_()\nr = grad_cam(f, h, p2, 0)\nassert r is not None, \"grad_cam returns nothing yet.\"\nassert isinstance(r, np.ndarray), \"Return a NumPy array. Use detach().numpy().\"\nassert r.shape == (16, 16), f\"The heatmap should have the size of the photo, (16, 16), but it has {r.shape}.\"\nassert np.isfinite(r).all() and r.min() >= -1e-6 and r.max() <= 1 + 1e-5, f\"The values should go from 0 to 1. They go from {r.min():.2f} to {r.max():.2f}.\"\nassert r[0, 0] > .95, \"For class 0, the hot zone should be the top left corner.\"\nassert r[-3:, -3:].max() < 1e-5, \"For class 0, the bottom right corner speaks against the class. The ReLU after the sum should make it 0.\"\nr = grad_cam(f, h, p2, 1)\nassert r[-1, -1] > .95 and r[:3, :3].max() < 1e-5, \"For class 1, the hot zone should be the bottom right corner. Start the backward from the score of the label that you receive.\"\nr = grad_cam(f, h, p2, 2)\nassert np.isfinite(r).all() and r.max() < 1e-5, \"Nothing pushes for class 2, so the heatmap should be only zeros. Take care of the division by 0.\"\nfrom pretrained import small_net\nm = small_net().eval(); torch.manual_seed(0); q = torch.rand(3, 32, 48); H = lambda a: m.fc(a.mean((2, 3)))\nA = m.features(q[None]); A.retain_grad(); H(A)[0, 4].backward()\nc = torch.relu((A.grad.mean((2, 3), keepdim=True) * A).sum(1))[0].detach().numpy(); c = cv2.resize(c / (c.max() + 1e-8), (48, 32)); m.zero_grad()\nr = grad_cam(m.features, H, q, 4)\nassert r.shape == (32, 48), f\"For a photo of 32 x 48, the heatmap should have the shape (32, 48). cv2.resize wants (width, height). You have {r.shape}.\"\nassert np.allclose(r, c, atol=1e-3), \"The values are not right for a real network. The weight of a map is the MEAN of its gradient.\"\n",
"practice": [
{
"h": "<p>Write <code>grad_cam(features, head, photo, label)</code>:</p><ul><li><code>features</code> is the convolution part: from (1, 3, H, W) to the maps (1, C, h, w)</li><li><code>head</code> is the rest: from the maps to the scores (1, classes)</li><li><code>photo</code> is a tensor (3, H, W), and <code>label</code> a class number</li><li>return a NumPy array of the shape <strong>(H, W)</strong>, with values from 0 to 1. The biggest value is 1. If nothing pushes for the class, return only zeros, without any <code>nan</code>.</li></ul><p>Use <code>cv2.resize</code> with its normal interpolation for the last step, and divide by the maximum <strong>before</strong> it.</p>"
}
],
"hints": [
"<code>maps = features(photo.unsqueeze(0))</code>, then <code>maps.retain_grad()</code>, then <code>head(maps)[0, label].backward()</code>.",
"<code>weights = maps.grad.mean(dim=(2, 3), keepdim=True)</code> keeps the shape (1, C, 1, 1), so it multiplies the maps directly.",
"<code>heat / (heat.max() + 1e-8)</code> never divides by 0. For the size: <code>cv2.resize(heat, (photo.shape[2], photo.shape[1]))</code>."
],
"quiz": [
{
"q": "The heatmap is hot on the background, and not on the leaf. What do you conclude?",
"right": "the model learned the wrong thing",
"wrong": [
"the model is excellent",
"the photo is too small"
],
"see": 0,
"why": "Like the network that looked at the snow and not at the wolf."
},
{
"q": "Which layer does Grad-CAM use?",
"right": "the last convolution",
"wrong": [
"the first convolution",
"the softmax"
],
"see": 1,
"why": "It still knows where things are, and already what they are."
},
{
"q": "Which photos do you look at first?",
"right": "the wrong answers",
"wrong": [
"the most beautiful ones",
"the training photos"
],
"see": 4,
"why": "They teach you the most."
}
],
"summary": [
{
"h": "<p>Grad-CAM draws a heatmap that shows which zones of the photo decided the answer.</p><h3>What to remember</h3><ul><li>It uses the last convolution: it knows what is there, and still where.</li><li>If the background is hot, the model learned the wrong thing, even with a good accuracy.</li><li>Start with the photos that the model got wrong.</li></ul>"
}
]
},
"Leaffliction::build::Show how many images each class has": {
"level": 2,
"overview": [
{
"h": "<p>The first program of the project: go through the folders of the dataset, count the images of each class, and draw a chart.</p><p>These pages use 140 <strong>invented</strong> leaves of 64 × 64, drawn by a program, in 4 classes. Your real dataset has thousands of real photos of apple and grape leaves, and they are more difficult.</p>"
}
],
"course": [
{
"h": "<h3>The folders are the labels</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>leaves/\n  Apple_Black_rot/   001.png  002.png ...\n  Apple_healthy/     001.png  002.png ...\n  Apple_rust/\n  Apple_scab/</pre></div></div>"
},
{
"h": "<p>There is no CSV file. The name of the folder is the class. This is a very common format, and <code>torchvision.datasets.ImageFolder</code> reads it directly.</p><h3>Go through folders with pathlib</h3><p><strong>Example 1: count the files of each folder</strong></p>"
},
{
"c": "from pathlib import Path\n\nroot = Path(\"leaves\")\nfor folder in sorted(root.iterdir()):\n    if folder.is_dir():\n        files = sorted(folder.iterdir())\n        print(folder.name, len(files), \"files, first:\", files[0].name)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Apple_Black_rot 36 files, first: 001.png\nApple_healthy 60 files, first: 001.png\nApple_rust 16 files, first: 001.png\nApple_scab 28 files, first: 001.png</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>iterdir()</code> gives what is inside a folder, and <code>is_dir()</code> keeps only the folders.</li><li><code>folder.name</code> is the name of the class.</li><li>Healthy has 60 photos and rust has only 16: the classes are not balanced.</li></ul><p>Always use <code>sorted</code>. The order of the files is different from one computer to another, and the class numbers must always be the same.</p><h3>Draw the distribution</h3><p><strong>Example 2: bars and a pie</strong></p>"
},
{
"c": "import matplotlib.pyplot as plt\n\ncounts = {\"Apple_healthy\": 60, \"Apple_Black_rot\": 36, \"Apple_scab\": 28, \"Apple_rust\": 16}\nfigure, (left, right) = plt.subplots(1, 2, figsize=(11, 4))\nbars = left.barh(list(counts), list(counts.values()), color=\"#3b7dd8\")\nleft.bar_label(bars, padding=4)\nleft.invert_yaxis()\nleft.margins(x=0.12)\nleft.set_xlabel(\"images\")\nright.pie(list(counts.values()), labels=list(counts), autopct=\"%.0f%%\")\nplt.tight_layout()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/show-how-many-images-each-class-has-2.png\" width=\"1178\" height=\"428\" alt=\"bars and a pie\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>barh</code> draws horizontal bars, and <code>bar_label</code> writes the number next to each one.</li><li><code>invert_yaxis()</code> puts the first class on top.</li><li><code>autopct=&quot;%.0f%%&quot;</code> writes the percentage on the pie, without decimals.</li></ul><p>The subject usually asks for a pie chart and a bar chart. The bars are easier to compare. Read your subject for the exact names and options.</p><h3>Look at the photos too</h3><p>A count is not enough. Open 20 photos of each class. Look for photos in the wrong folder, black photos, copies. And ask yourself: can <strong>I</strong> see the difference between the classes?</p>"
}
],
"begin": "from collections import Counter\nfrom pathlib import Path\n\nENDINGS = {\".png\", \".jpg\", \".jpeg\"}\n\ndef count(root):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(count(\"leaves\"))\nprint(count(\"leaves/Apple_rust\"))\n",
"solved": [
{
"h": "<p>The dataset is given as a path, and the program must work for <code>leaves</code> and also for <code>leaves/Apple_rust</code> alone. How do you find the images in the two cases?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong><code>rglob(&quot;*&quot;)</code></strong> goes through a folder and everything inside it, at any depth.</li><li><strong>Keep only the images,</strong> with the end of the name, in small letters: <code>.JPG</code> is an image too.</li><li><strong>The class is the name of the parent folder:</strong> <code>path.parent.name</code>.</li><li><strong>Count</strong> with <code>Counter</code>.</li></ol>"
}
],
"solution": [
{
"c": "# the tools that we need\nfrom collections import Counter\nfrom pathlib import Path\n\n# the endings of image files\nENDINGS = {\".png\", \".jpg\", \".jpeg\"}\n\n# root is the path that the user gives\ndef count(root):\n    # rglob looks in all the folders below. The class is the name of the folder of the\n    # photo\n    return Counter(p.parent.name for p in Path(root).rglob(\"*\") if p.suffix.lower() in ENDINGS)\n\n# the full dataset\nprint(count(\"leaves\"))\n# one class alone works too\nprint(count(\"leaves/Apple_rust\"))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Counter({&#x27;Apple_healthy&#x27;: 60, &#x27;Apple_Black_rot&#x27;: 36, &#x27;Apple_scab&#x27;: 28, &#x27;Apple_rust&#x27;: 16})\nCounter({&#x27;Apple_rust&#x27;: 16})</pre></div></div>"
}
],
"starter": "from pathlib import Path\nimport matplotlib.pyplot as plt\n\ndef count_images(folder):\n    pass\n\ndef imbalance(counts):\n    pass\n\ndef plot_distribution(counts):\n    pass\n\n\ncounts = count_images(\"leaves\")\nprint(counts)\n",
"tests": "import os, shutil, matplotlib.pyplot as plt\nc = count_images(\"leaves\")\nassert c is not None, \"count_images returns nothing yet.\"\nassert dict(c) == {\"Apple_Black_rot\": 36, \"Apple_healthy\": 60, \"Apple_rust\": 16, \"Apple_scab\": 28}, f\"The counts are not right. You have {dict(c)}.\"\nassert list(c) == sorted(c), \"The classes should be in alphabetical order. Use sorted.\"\nshutil.rmtree(\"zz_set\", ignore_errors=True)\nfor d in (\"b\", \"a\", \"c\"): os.makedirs(\"zz_set/\" + d)\nfor f in (\"b/1.png\", \"b/2.JPG\", \"b/3.jpeg\", \"b/notes.txt\", \"a/1.PNG\", \"readme.md\", \"9.png\"): open(\"zz_set/\" + f, \"w\").close()\nc = dict(count_images(\"zz_set\")); shutil.rmtree(\"zz_set\")\nassert \"c\" in c, \"A folder without images is a class too, with the count 0.\"\nassert set(c) == {\"a\", \"b\", \"c\"}, f\"The classes should be the 3 folders a, b and c. You have {sorted(c)}.\"\nassert c[\"b\"] == 3, f\"The folder b has 3 images (.png, .JPG, .jpeg) and one text file, but you count {c['b']}.\"\nassert c == {\"a\": 1, \"b\": 3, \"c\": 0}, f\"You should have a: 1, b: 3, c: 0. You have {c}.\"\ntry: count_images(\"no_folder_here\")\nexcept FileNotFoundError: pass\nelse: raise AssertionError(\"For a folder that does not exist, raise a FileNotFoundError.\")\nassert imbalance({\"a\": 60, \"b\": 15}) == 4, \"imbalance should be the biggest count divided by the smallest: 60 / 15 = 4.\"\nassert imbalance({\"a\": 60, \"b\": 0}) == float(\"inf\"), \"If a class is empty, imbalance should return float('inf').\"\nshown = []; real = plt.show; plt.show = lambda *a, **k: shown.append([p for ax in plt.gcf().axes for p in ax.patches]); plt.close(\"all\")\ntry: plot_distribution({\"x\": 5, \"y\": 20, \"z\": 11})\nfinally: plt.show = real; plt.close(\"all\")\nassert shown, \"plot_distribution should end with plt.show().\"\ns = [(b.get_width(), b.get_height()) for b in shown[0]]\nassert len(s) == 3, f\"The chart should have 3 bars, one per class. I found {len(s)}.\"\nassert [20, 11, 5] in ([round(w, 6) for w, h in s], [round(h, 6) for w, h in s]), \"The bars should go from the biggest class to the smallest one.\"\n",
"practice": [
{
"h": "<ol><li><code>count_images(folder)</code> returns a dict: class name → number of images, in alphabetical order. Each folder directly inside <code>folder</code> is a class, even if it is empty. Count only <code>.png</code>, <code>.jpg</code> and <code>.jpeg</code> files, also in capital letters. If <code>folder</code> does not exist, raise a <code>FileNotFoundError</code>.</li><li><code>imbalance(counts)</code>: the biggest class divided by the smallest one. If a class is empty, return <code>float(&quot;inf&quot;)</code>.</li><li><code>plot_distribution(counts)</code> draws one bar per class, from the biggest class to the smallest, then calls <code>plt.show()</code>.</li></ol>"
}
],
"hints": [
"<code>Path(folder).iterdir()</code> raises a <code>FileNotFoundError</code> for you, when you really read it.",
"<code>sum(1 for f in d.iterdir() if f.suffix.lower() in ENDINGS)</code>.",
"<code>sorted(counts, key=counts.get, reverse=True)</code> gives the names from the biggest class to the smallest."
],
"quiz": [
{
"q": "Where are the labels in this dataset?",
"right": "in the names of the folders",
"wrong": [
"in a CSV file",
"in the pixels"
],
"see": 0,
"why": "This is a very common format."
},
{
"q": "Why do you always use <code>sorted</code>?",
"right": "the class numbers must be the same on every computer",
"wrong": [
"the photos become smaller",
"to remove the copies"
],
"see": 1,
"why": "The order of the files is different from one computer to another."
},
{
"q": "You counted the images. What else do you do?",
"right": "open some photos of each class",
"wrong": [
"start the training at once",
"delete the small classes"
],
"see": 3,
"why": "Look for photos in the wrong folder, black photos and copies."
}
],
"summary": [
{
"h": "<p>Before the training, count the photos of each folder and look at some of them.</p><h3>What to remember</h3><ul><li>The name of the folder is the label.</li><li>Use <code>sorted</code>, so each class has the same number on each computer.</li><li>Look for wrong photos, black photos and copies.</li></ul>"
}
]
},
"Leaffliction::build::Balance the dataset with augmentation": {
"level": 2,
"overview": [
{
"h": "<p>The second program: make new images for the small classes, until every class has the same number. Save them in a new folder.</p><p>Attention to the order: <strong>first</strong> split into training and validation, <strong>then</strong> augment only the training part.</p>"
}
],
"course": [
{
"h": "<h3>Why this order is so important</h3><p>Imagine that you augment first. <code>001.png</code> goes to the training, and <code>001_flip.png</code> goes to the validation. The network already saw this leaf. Your score is 98%, but it is false. In the evaluation, with new photos, you fall to 80%.</p><p>This is a <strong>data leak</strong>, the same problem as in your first project.</p><p><strong>Example 1: the same leaf on the two sides</strong></p>"
},
{
"c": "import random\n\nfiles = [f\"{i:03}.png\" for i in range(100)]\naugmented = files + [f.replace(\".png\", \"_flip.png\") for f in files]\nrandom.seed(0)\nrandom.shuffle(augmented)\nvalidation, training = augmented[:40], augmented[40:]\nseen = {f[:3] for f in training}\nleaked = sum(f[:3] in seen for f in validation)\nprint(f\"{leaked} of {len(validation)} validation images are leaves of the training\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>30 of 40 validation images are leaves of the training</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>{i:03}</code> writes the number with 3 places: 000, 001.</li><li>We make the flips first, and then we mix and cut. This is the mistake.</li><li><code>f[:3]</code> is the number of the leaf. 30 of the 40 validation images show a leaf that is also in the training.</li><li>So the score would be too good. Cut first, and then make the new images.</li></ul><h3>Keep the original files clean</h3><p>Never write in the folder of the dataset. Make a new folder, for example <code>augmented/</code>. Then you can delete it and start again.</p><h3>Good names</h3><p><code>001.png</code> → <code>001_flip.png</code>, <code>001_rotate.png</code>, <code>001_light.png</code>. You can see which transformation it is, and which original. The subject asks for 6 types of augmentation, for example flip, rotation, skew, shear, crop and distortion. Read your subject for its exact list.</p><h3>How many are missing?</h3><p><strong>Example 2: how many images to add</strong></p>"
},
{
"c": "counts = {\"Apple_Black_rot\": 29, \"Apple_healthy\": 48, \"Apple_rust\": 13, \"Apple_scab\": 22}\ntarget = max(counts.values())\nfor name, n in counts.items():\n    print(f\"{name:16} {n:3} + {target - n}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Apple_Black_rot   29 + 19\nApple_healthy     48 + 0\nApple_rust        13 + 35\nApple_scab        22 + 26</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>max(counts.values())</code> is the biggest class: 48.</li><li>Each class needs 48 minus its own count. Rust needs 48 - 13 = 35.</li></ul><p>If rust has 13 images and needs 35 more, each photo needs almost 3 new versions. If you must make 10 versions of each photo, the class stays poor: many images, but few different leaves.</p>"
}
],
"begin": "def work_list(files, transformations, missing):\n    pass          # write your code here, in place of pass\n\n\n# try it\nfor pair in work_list([\"001.png\", \"002.png\", \"003.png\"], [\"flip\", \"rotate\", \"light\"], 5):\n    print(pair)\n",
"solved": [
{
"h": "<p>Write a tool that makes the list of the work: which file, with which transformation, until a class is complete. Never the same pair twice.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>All the pairs</strong> (file, transformation) are possible work.</li><li><strong>The order:</strong> first every file with the first transformation, then every file with the second one. So all the leaves are used before one is used twice.</li><li><strong>Mix the transformations,</strong> so that a class does not get only flips: shift the transformation by the number of the file.</li><li><strong>Cut</strong> the list at the missing number. If there are not enough pairs, say it with an error.</li></ol>"
}
],
"solution": [
{
"c": "# files, names of the transformations, and how many images are absent\ndef work_list(files, transformations, missing):\n    # the number of transformations\n    n = len(transformations)\n    # first each file one time, then again with the next transformation\n    pairs = [(f, transformations[(i + turn) % n]) for turn in range(n) for i, f in enumerate(files)]\n    # do we need more than what is possible?\n    if missing > len(pairs):\n        # say it clearly, and do not make copies\n        raise ValueError(f\"only {len(pairs)} different images are possible\")\n    # only as many as we need\n    return pairs[:missing]\n\n# an example\nfor pair in work_list([\"001.png\", \"002.png\", \"003.png\"], [\"flip\", \"rotate\", \"light\"], 5):\n    # print each pair\n    print(pair)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(&#x27;001.png&#x27;, &#x27;flip&#x27;)\n(&#x27;002.png&#x27;, &#x27;rotate&#x27;)\n(&#x27;003.png&#x27;, &#x27;light&#x27;)\n(&#x27;001.png&#x27;, &#x27;rotate&#x27;)\n(&#x27;002.png&#x27;, &#x27;light&#x27;)</pre></div></div>"
}
],
"starter": "import shutil\nfrom pathlib import Path\nimport cv2\n\ndef split_files(folder, part=0.2, seed=0):\n    pass\n\ndef balance(files, output):\n    pass\n\n\nparts = split_files(\"leaves\")\nprint(parts)\n",
"tests": "import os, glob, shutil, cv2, numpy as np\nfrom collections import Counter\nr = split_files(\"leaves\")\nassert r is not None, \"split_files returns nothing yet.\"\ntr, va = [[str(p).replace(\"\\\\\", \"/\") for p in l] for l in r]\nfull = sorted(glob.glob(\"leaves/*/*.png\"))\nassert sorted(tr + va) == full, \"Each image should be in exactly one of the two lists, with its path like leaves/Apple_rust/001.png.\"\nk = lambda p: p.split(\"/\")[-2]\nassert Counter(map(k, va)) == {\"Apple_Black_rot\": 7, \"Apple_healthy\": 12, \"Apple_rust\": 3, \"Apple_scab\": 6}, f\"In each class, 20% should go to the validation: 7, 12, 3 and 6 images. You have {dict(Counter(map(k, va)))}.\"\nr2 = split_files(\"leaves\"); r3 = split_files(\"leaves\", seed=1)\nassert sorted(map(str, r2[1])) == sorted(map(str, r[1])), \"The same seed should give the same split.\"\nassert sorted(map(str, r3[1])) != sorted(map(str, r[1])), \"Another seed should give another split. Are the images taken at random?\"\nshutil.rmtree(\"zz_out\", ignore_errors=True); os.makedirs(\"zz_out/old\"); open(\"zz_out/old/x.png\", \"w\").close()\nbalance(tr, \"zz_out\")\nnew = sorted(p.replace(\"\\\\\", \"/\") for p in glob.glob(\"zz_out/*/*\"))\nassert len(new) > 1, \"balance does not write any image yet.\"\nassert not os.path.exists(\"zz_out/old\"), \"Delete the old output folder first: it still contains files of the last run.\"\nc = Counter(map(k, new))\nassert set(c) == set(map(k, tr)), f\"output should contain one folder per class. I found {sorted(c)}.\"\nassert set(c.values()) == {48}, f\"Each class should have 48 images, like the biggest one. You have {dict(c)}. If a number is too small, maybe two images have the same name.\"\nnames = {k(p) + \"/\" + os.path.basename(p): p for p in new}\nfor p in tr:\n    q = names.get(k(p) + \"/\" + os.path.basename(p))\n    assert q, f\"The original {p} is not in the output folder.\"\n    assert (cv2.imread(q) == cv2.imread(p)).all(), f\"{q} is not the same image as {p}.\"\nori = {k(p) + \"/\" + os.path.basename(p)[:-4]: p for p in tr}; extra = [n for n in names if n[:-4] not in ori]; kinds = set(); used = Counter()\nfor n in extra:\n    stem, _, kind = n[:-4].partition(\"_\") if False else (n[:-4].rsplit(\"/\", 1)[0] + \"/\" + n[:-4].rsplit(\"/\", 1)[1].split(\"_\", 1)[0], \"\", n[:-4].rsplit(\"/\", 1)[1].partition(\"_\")[2])\n    assert stem in ori and kind, f\"The name {n} is not right. It should be <old name>_<transformation>.png, with the name of a training image.\"\n    a, b = cv2.imread(names[n]), cv2.imread(ori[stem])\n    assert a is not None and a.shape == b.shape, f\"{n} cannot be read, or it has another size.\"\n    d = np.abs(a.astype(int) - b).mean()\n    assert d > .5, f\"{n} is the same image as the original.\"\n    kinds.add(kind); used[stem] += 1\nassert len(kinds) >= 3, f\"Use at least 3 different transformations. I found {sorted(kinds)}.\"\nrust = [v for s, v in used.items() if \"rust\" in s]\nassert len(rust) == 13, f\"Use all the 13 training images of rust to make new ones, not only {len(rust)} of them.\"\nassert not any(os.path.basename(p)[:3] == os.path.basename(n)[:3] and k(p) == n.split(\"/\")[0] for p in va for n in extra), \"A validation image was used.\"\nassert sorted(glob.glob(\"leaves/*/*.png\")) == full, \"You wrote files in the folder of the dataset.\"\nshutil.rmtree(\"zz_out\")\n",
"practice": [
{
"h": "<ol><li><code>split_files(folder, part=0.2, seed=0)</code> returns two lists of paths (texts like <code>leaves/Apple_rust/001.png</code>): training, validation. For <strong>each class</strong>, <code>round(n * part)</code> images go to the validation, taken at random with the seed.</li><li><code>balance(files, output)</code> receives a list of paths. It copies each image into <code>output/&lt;class&gt;/</code>, with the same name. Then it adds transformed images to the small classes, until each class has the size of the biggest one. The new names are <code>&lt;old name&gt;_&lt;transformation&gt;.png</code>. Use at least 3 different transformations. If <code>output</code> already exists, delete it first.</li></ol>"
}
],
"hints": [
"<code>rng = random.Random(seed)</code>, then <code>rng.sample(files, round(len(files) * part))</code> for each class.",
"Make a dict name → function, for example <code>{&quot;flip&quot;: lambda im: cv2.flip(im, 1), ...}</code>, and use <code>work_list</code> from the exercise above.",
"<code>cv2.imread</code> and <code>cv2.imwrite</code> both use BGR, so the colors stay right if you do not convert."
],
"quiz": [
{
"q": "What do you do first?",
"right": "split into training and validation",
"wrong": [
"make the new images",
"train the network"
],
"see": 0,
"why": "Else the same leaf can be in the two parts."
},
{
"q": "Where do you write the new images?",
"right": "in a new folder",
"wrong": [
"in the folder of the dataset",
"in place of the originals"
],
"see": 1,
"why": "Then you can delete them and start again."
},
{
"q": "You need 10 versions of each photo of rust. What is the problem?",
"right": "many images, but few different leaves",
"wrong": [
"the disk is full",
"the class becomes too big"
],
"see": 3,
"why": "The class stays poor."
}
],
"summary": [
{
"h": "<p>Make new images for the small classes, until each class has the same number.</p><h3>What to remember</h3><ul><li>The order is important: split first, then augment the training part only.</li><li>Write the new images in a new folder, and never touch the originals.</li><li>Ten versions of one leaf are still only one leaf. Real photos are better.</li></ul>"
}
]
},
"Leaffliction::build::Extract features from the leaves": {
"level": 2,
"overview": [
{
"h": "<p>The third program shows <strong>what is interesting in a leaf</strong>: the blurred leaf, its mask, its contour, its size, its colors. Such numbers are called <strong>features</strong>.</p><p>Before deep learning, this was the only way. Today it is still useful to understand your data, and as a simple model to compare with.</p>"
}
],
"course": [
{
"h": "<h3>From the photo to six pictures</h3><p><strong>Example 1: six pictures from one leaf</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\nimport numpy as np\n\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\nblur = cv2.GaussianBlur(image, (5, 5), 0)\nsaturation = cv2.cvtColor(blur, cv2.COLOR_RGB2HSV)[:, :, 1]\n_, mask = cv2.threshold(saturation, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)\ncontours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)\nleaf = max(contours, key=cv2.contourArea)\n\nonly_leaf = image.copy()\nonly_leaf[mask == 0] = 255\nshape = image.copy()\ncv2.drawContours(shape, [leaf], -1, (255, 0, 255), 2)\nx, y, w, h = cv2.boundingRect(leaf)\ncv2.rectangle(shape, (x, y), (x + w, y + h), (0, 0, 255), 2)\npoints = image.copy()\nfor px, py in leaf[:: max(1, len(leaf) // 30), 0]:\n    cv2.circle(points, (int(px), int(py)), 3, (255, 0, 0), -1)\n\npictures = {\"original\": image, \"blur\": blur, \"mask\": mask, \"leaf only\": only_leaf, \"contour and box\": shape, \"points on the contour\": points}\nfigure, axes = plt.subplots(2, 3, figsize=(11, 6))\nfor ax, (name, picture) in zip(axes.flat, pictures.items()):\n    ax.imshow(picture, cmap=\"gray\")\n    ax.set_title(name)\n    ax.axis(\"off\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/extract-features-from-the-leaves-1.png\" width=\"959\" height=\"529\" alt=\"six pictures from one leaf\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The mask separates the leaf: where it is 0, we paint the pixel white with 255.</li><li>In <code>drawContours</code>, <code>-1</code> means all the contours, and <code>2</code> is the width of the line.</li><li><code>leaf[:: max(1, len(leaf) // 30), 0]</code> takes about 30 points of the contour.</li><li>In <code>circle</code>, <code>-1</code> means: fill the circle.</li></ul><p>Your subject shows six transformations of this kind. Many students use the library <strong>PlantCV</strong>, which is made for plants. It is based on OpenCV, so you already know the ideas.</p><h3>The histogram of colors</h3><p>How many pixels have each value? Count only inside the mask, or the background hides everything.</p><p><strong>Example 2: the colors of the leaf</strong></p>"
},
{
"c": "import cv2\nimport matplotlib.pyplot as plt\n\nimage = cv2.cvtColor(cv2.imread(\"leaf.png\"), cv2.COLOR_BGR2RGB)\nsaturation = cv2.cvtColor(image, cv2.COLOR_RGB2HSV)[:, :, 1]\nmask = (saturation > 90).astype(\"uint8\")\nfor channel, color in enumerate([\"red\", \"green\", \"blue\"]):\n    plt.plot(cv2.calcHist([image], [channel], mask, [256], [0, 256]), color=color, label=color)\nplt.xlabel(\"value of the pixel\")\nplt.ylabel(\"pixels\")\nplt.legend()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/extract-features-from-the-leaves-2.png\" width=\"638\" height=\"475\" alt=\"the colors of the leaf\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>calcHist</code> counts how many pixels have each value, from 0 to 255.</li><li>The mask keeps only the pixels with a strong color, so the background is not counted.</li><li>We draw one line for each color: red, green and blue.</li></ul><p>The small hill of red on the right comes from the brown spots.</p><h3>A mask is not always easy</h3><p>With the real photos, the shadow of the leaf can enter the mask, and the light changes. Try your program on 20 photos of each class, not only on one.</p>"
}
],
"begin": "import cv2\nimport numpy as np\n\nnames = [\"Apple_healthy\", \"Apple_Black_rot\", \"Apple_rust\", \"Apple_scab\"]          # leaves/Apple_rust/001.png\n\n# write your code here\n",
"solved": [
{
"h": "<p>Find a rule for \"brown\". How many pixels of the leaf are brown, in each class?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Look at the colors.</strong> A healthy leaf has about (72, 128, 48): the green is much bigger than the red. A brown pixel has about (150, 104, 62): the red is bigger.</li><li><strong>The rule:</strong> red &gt; 88% of green.</li><li><strong>Measure 15 photos of each class,</strong> and print the mean and the median.</li><li><strong>Compare the two.</strong> One healthy leaf is a little yellow, so the rule calls almost all of it brown. This one photo pulls the mean of the healthy class up. The median is not fooled.</li><li><strong>Read the medians.</strong> The rule finds black rot and rust. But scab has almost nothing: its spots are <strong>dark green</strong>, not brown. One feature is not enough.</li></ol>"
}
],
"solution": [
{
"c": "# OpenCV, for the images\nimport cv2\n# NumPy, for the arrays\nimport numpy as np\n\n# the four classes\nfor name in [\"Apple_healthy\", \"Apple_Black_rot\", \"Apple_rust\", \"Apple_scab\"]:\n    # the result of each photo\n    shares = []\n    # 15 photos of each class\n    for i in range(1, 16):\n        # read the photo in RGB\n        image = cv2.cvtColor(cv2.imread(f\"leaves/{name}/{i:03}.png\"), cv2.COLOR_BGR2RGB)\n        # the leaf has strong colors, the background has not\n        leaf = cv2.cvtColor(image, cv2.COLOR_RGB2HSV)[:, :, 1] > 80\n        # astype(int) avoids errors with small whole numbers\n        red, green = image[:, :, 0].astype(int), image[:, :, 1].astype(int)\n        # brown: red is almost as big as green, or bigger. Then the share of the leaf\n        shares.append(((red > 0.88 * green) & leaf).sum() / leaf.sum())\n    # compare the four classes\n    print(f\"{name:16} brown: mean {np.mean(shares):5.1%}  median {np.median(shares):5.1%}  biggest {max(shares):5.1%}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Apple_healthy    brown: mean  6.8%  median  0.0%  biggest 100.0%\nApple_Black_rot  brown: mean 19.0%  median 16.0%  biggest 89.1%\nApple_rust       brown: mean  6.4%  median  6.2%  biggest  8.7%\nApple_scab       brown: mean  1.5%  median  0.8%  biggest  5.6%</pre></div></div>"
}
],
"starter": "import cv2\nimport numpy as np\n\ndef leaf_features(image):\n    pass\n\ndef is_sick(features):\n    pass\n\n\nfor name in [\"Apple_healthy\", \"Apple_Black_rot\", \"Apple_rust\", \"Apple_scab\"]:\n    image = cv2.cvtColor(cv2.imread(f\"leaves/{name}/001.png\"), cv2.COLOR_BGR2RGB)\n    print(name, leaf_features(image))\n",
"tests": "import numpy as np, leaf_maker as L\nrng = np.random.default_rng(21); rows = [(k,) + L.leaf(k, rng) for _ in range(30) for k in sorted(L.COUNTS)]\nf = leaf_features(rows[0][1])\nassert f is not None, \"leaf_features returns nothing yet.\"\nassert isinstance(f, dict) and set(f) >= {\"leaf\", \"width\", \"height\", \"brown\", \"dark\"}, \"The dict needs the keys leaf, width, height, brown and dark.\"\nF = []; err = {k: [] for k in (\"leaf\", \"width\", \"height\", \"brown\", \"dark\")}\nfor k, im, m, s in rows:\n    keep = im.copy(); f = leaf_features(im); F.append(f)\n    assert (im == keep).all(), \"You changed the image that you received.\"\n    a = im.astype(int); v = a.max(2); ys, xs = np.nonzero(m)\n    t = {\"leaf\": m.mean(), \"width\": xs.max() - xs.min() + 1, \"height\": ys.max() - ys.min() + 1, \"brown\": (a[..., 0] > .88 * a[..., 1])[m].mean(), \"dark\": (v < .72 * np.median(v[m]))[m].mean()}\n    for q in t: err[q].append(abs(float(f[q]) - t[q]))\nlim = {\"leaf\": .03, \"width\": 3, \"height\": 3, \"brown\": .05, \"dark\": .05}\nsay = {\"leaf\": \"Divide the area of the mask by the number of pixels of the photo.\", \"width\": \"Use the box of the biggest contour.\", \"height\": \"Use the box of the biggest contour. The order is x, y, width, height.\", \"brown\": \"Count only inside the leaf, and divide by the area of the LEAF. Convert to int before you multiply.\", \"dark\": \"Use image.max(axis=2), and the median of the leaf pixels only.\"}\nfor q in err: assert np.median(err[q]) < lim[q], f\"The feature {q} is not right: the usual error is {np.median(err[q]):.2f}. {say[q]}\"\nr = [is_sick(x) for x in F]\nassert r[0] is not None, \"is_sick returns nothing yet.\"\ny = np.array([k != \"Apple_healthy\" for k, *_ in rows]); r = np.array(r, dtype=bool)\nassert not r.all() and r.any(), \"is_sick gives the same answer for every leaf.\"\nh, d = (r[~y] == 0).mean(), r[y].mean()\nassert (h + d) / 2 >= .85, f\"is_sick finds {d:.0%} of the sick leaves, and {h:.0%} of the healthy ones. The mean should be at least 85%. Print the features and choose better limits. Use brown and dark.\"\n",
"practice": [
{
"h": "<ol><li><code>leaf_features(image)</code> receives an RGB image and returns a dict:</li></ol><p>   - <code>&quot;leaf&quot;</code>: the share of the photo that the leaf covers, from 0 to 1    - <code>&quot;width&quot;</code> and <code>&quot;height&quot;</code>: the size of the box around the leaf, in pixels    - <code>&quot;brown&quot;</code>: the share of the <strong>leaf</strong> pixels where red &gt; 0.88 × green    - <code>&quot;dark&quot;</code>: the share of the <strong>leaf</strong> pixels where the biggest channel is under 0.72 × the median of this value in the leaf</p><ol start=\"2\"><li><code>is_sick(features)</code> returns True or False, with a simple rule that you choose. It must be right for at least 85% of new leaves. Print the features of some photos first, to find good limits.</li></ol><p>For the mask, use the method of the lesson \"Blur, mask and contours\", with only the biggest zone.</p>"
}
],
"hints": [
"<code>inside = mask &gt; 0</code>, then <code>values = image[inside].astype(int)</code>: one line per leaf pixel, with 3 columns.",
"<code>brown = (values[:, 0] &gt; 0.88 * values[:, 1]).mean()</code>. For dark: <code>v = values.max(axis=1)</code>, then compare v with <code>0.72 * np.median(v)</code>.",
"<code>is_sick</code> can be <code>features[&quot;brown&quot;] &gt; a or features[&quot;dark&quot;] &gt; b</code>. Look at the healthy leaves to find a and b."
],
"quiz": [
{
"q": "Why do you count the colors only inside the mask?",
"right": "the background would hide everything",
"wrong": [
"the mask has more colors",
"it is a rule of PyTorch"
],
"see": 1,
"why": "You want the leaf, and not the table behind it."
},
{
"q": "Your mask works on one photo. Are you finished?",
"right": "no, try 20 photos of each class",
"wrong": [
"yes",
"yes, if the photo is big"
],
"see": 2,
"why": "The shadow and the light change in real photos."
},
{
"q": "What is such a feature good for today?",
"right": "to understand the data, and as a simple model",
"wrong": [
"to replace the labels",
"nothing at all"
],
"see": 0,
"why": "Before deep learning, it was the only way."
}
],
"summary": [
{
"h": "<p>Show what is interesting in a leaf: mask, contour, size, colors. These numbers help you to understand the data.</p><h3>What to remember</h3><ul><li>Count the colors only inside the mask, or the background hides everything.</li><li>Test the mask on many photos of each class, and not on one.</li><li>A simple model with these features is a good thing to compare with.</li></ul>"
}
]
},
"Leaffliction::build::Train the classifier": {
"level": 2,
"overview": [
{
"h": "<p>The fourth program: read the balanced images, train the network, and save <strong>everything</strong> that the next program needs.</p><p>The training loop is the one of step 3. New here: you keep the best epoch, not the last one.</p>"
}
],
"course": [
{
"h": "<h3>The parts of the program</h3><ol><li>Split, then balance the training part (last two lessons)</li><li>Read the images: RGB, one size, from 0 to 1, shape (N, 3, H, W)</li><li>Create the network, the loss function and the optimizer</li><li>At each epoch: train, then measure on the validation part</li><li>Keep the weights of the best epoch</li><li>Save the weights <strong>and</strong> the names of the classes <strong>and</strong> the size of the images</li></ol><h3>Images from files, batch by batch</h3><p>Here, 140 small images fit in memory. Your real dataset does not. A <code>Dataset</code> reads each file only when it is needed:</p><p><strong>Example 1: read the photos when we need them</strong></p>"
},
{
"c": "from pathlib import Path\nimport cv2\nimport torch\nfrom torch.utils.data import DataLoader, Dataset\n\nclass Leaves(Dataset):\n    def __init__(self, folder, size):\n        self.files = sorted(Path(folder).glob(\"*/*.png\"))\n        self.names = sorted({f.parent.name for f in self.files})\n        self.size = size\n\n    def __len__(self):\n        return len(self.files)\n\n    def __getitem__(self, i):\n        path = self.files[i]\n        image = cv2.cvtColor(cv2.imread(str(path)), cv2.COLOR_BGR2RGB)\n        image = cv2.resize(image, (self.size, self.size), interpolation=cv2.INTER_AREA)\n        return torch.tensor(image).permute(2, 0, 1).float() / 255, self.names.index(path.parent.name)\n\ndata = Leaves(\"leaves\", 32)\nimages, labels = next(iter(DataLoader(data, batch_size=16, shuffle=True)))\nprint(len(data), data.names)\nprint(tuple(images.shape), labels)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>140 [&#x27;Apple_Black_rot&#x27;, &#x27;Apple_healthy&#x27;, &#x27;Apple_rust&#x27;, &#x27;Apple_scab&#x27;]\n(16, 3, 32, 32) tensor([1, 0, 3, 0, 0, 0, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>self.names</code> is the sorted list of the folders, so the class number is always the same.</li><li><code>__getitem__</code> opens one photo, resizes it, and gives the tensor and the number of its class.</li><li>There are 140 photos. One batch has 16 of them, and each label is a number from 0 to 3.</li></ul><p>With real photos on your computer, add <code>num_workers=4</code> to the DataLoader: other processes read the files, while the network learns.</p><h3>The best epoch</h3><p>The validation accuracy goes up and down. The last epoch is not always the best one. Keep a <strong>copy</strong> of the weights each time the score is better:</p><p><strong>Example 2: a real copy of the weights</strong></p>"
},
{
"c": "import copy\nimport torch\nfrom torch import nn\n\nmodel = nn.Linear(2, 1)\nnot_a_copy = model.state_dict()\nreal_copy = copy.deepcopy(model.state_dict())\nwith torch.no_grad():\n    model.weight += 100\nprint(\"state_dict() moves with the model:\", not_a_copy[\"weight\"])\nprint(\"deepcopy stays:                   \", real_copy[\"weight\"])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>state_dict() moves with the model: tensor([[ 99.4348, 100.7056]])\ndeepcopy stays:                    tensor([[-0.5652,  0.7056]])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We save the weights in two ways, then we add 100 to the weights of the model.</li><li><code>state_dict()</code> shows the new weights: it is a window on the model, and not a copy.</li><li><code>deepcopy</code> still has the old ones. This is what we want.</li></ul><p>Without <code>deepcopy</code>, your \"best weights\" are always the last ones.</p><h3>A small lie in this score</h3><p>You choose the epoch <strong>with</strong> the validation part, so this score is a little too optimistic. For an honest number, keep a third part, the <strong>test</strong>, and use it one time at the end.</p>"
}
],
"begin": "import torch\nfrom torch import nn\n\ndef make_network(classes):\n    return nn.Sequential(nn.Conv2d(3, 8, 3), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2), nn.Flatten(), nn.Linear(8 * 15 * 15, classes))\n\nnames = [\"Apple_healthy\", \"Apple_rust\"]\nmodel = make_network(len(names)).eval()\n\n# write your code here\n",
"solved": [
{
"h": "<p>Save a model with everything that is needed to use it, then read it again and check that it gives the same answers.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>A dict</strong> with the weights, the names of the classes and the size.</li><li><strong><code>torch.save</code></strong> writes it, <code>torch.load</code> reads it.</li><li><strong>To load:</strong> first create the same architecture, then <code>load_state_dict</code>.</li><li><strong><code>eval()</code></strong> in the two cases, then compare the scores.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\n\n# build the network for this number of classes\ndef make_network(classes):\n    # one block, then the answer\n    return nn.Sequential(nn.Conv2d(3, 8, 3), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2), nn.Flatten(), nn.Linear(8 * 15 * 15, classes))\n\n# the names of the classes\nnames = [\"Apple_healthy\", \"Apple_rust\"]\n# eval: the network is used, not trained\nmodel = make_network(len(names)).eval()\n# save the weights, and also the names and the size of the photos\ntorch.save({\"weights\": model.state_dict(), \"names\": names, \"size\": 32}, \"model.pt\")\n\n# read the file again\nsaved = torch.load(\"model.pt\")\n# the same network, with the number of classes of the file\nother = make_network(len(saved[\"names\"]))\n# put the saved weights in it\nother.load_state_dict(saved[\"weights\"])\n# this one is used too, not trained\nother.eval()\n# one false photo with the right size\nx = torch.rand(1, 3, saved[\"size\"], saved[\"size\"])\n# no gradient is needed to use a network\nwith torch.no_grad():\n    # the two answers must be the same\n    print(model(x), other(x))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>tensor([[ 0.0533, -0.0643]]) tensor([[ 0.0533, -0.0643]])</pre></div></div>"
}
],
"starter": "import copy\nimport torch\nfrom torch import nn\n\ndef fit(model, X, y, X_val, y_val, epochs, rate=0.003, batch=16, seed=0):\n    pass\n\ndef save_model(path, model, names, size):\n    pass\n\n\nfrom leaf_tools import load_folder, split\n\nX, y, names = load_folder(\"leaves\", 32)\ntraining, validation = split(y)\nmodel = nn.Sequential(\n    nn.Conv2d(3, 8, 3, padding=1), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(4),\n    nn.Flatten(), nn.Linear(512, 4),\n)\nhistory = fit(model, X[training], y[training], X[validation], y[validation], epochs=5)\nprint(history)\n",
"tests": "import torch, os\nfrom torch import nn\nfrom leaf_tools import load_folder, split, accuracy\nX, y, names = load_folder(\"leaves\", 16); a, b = split(y, .3)\ntorch.manual_seed(3)\ndef net(): return nn.Sequential(nn.Conv2d(3, 8, 3, padding=1), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2), nn.Flatten(), nn.Dropout(.2), nn.Linear(512, 4))\nm = net(); sizes, modes = [], []\nh = m[0].register_forward_hook(lambda l, i, o: (sizes.append(len(o)), modes.append(l.training)) and None)\nH = fit(m, X[a], y[a], X[b], y[b], 8, rate=.01); h.remove()\nassert H is not None, \"fit returns nothing yet.\"\nassert len(H) == 8 and all(isinstance(r, dict) and set(r) >= {\"loss\", \"val_accuracy\"} for r in H), \"Return a list with one dict per epoch, with the keys loss and val_accuracy.\"\nassert all(isinstance(r[\"loss\"], float) and isinstance(r[\"val_accuracy\"], float) for r in H), \"Save Python floats, not tensors. Use item().\"\nt = [s for s, k in zip(sizes, modes) if k]\nassert t, \"The network is never in training mode. Call model.train() at the start of each epoch.\"\nassert max(t) == 16 and sum(t) == 8 * len(a), f\"In training mode, each epoch should use the {len(a)} training images once, in batches of 16.\"\nv = [s for s, k in zip(sizes, modes) if not k]\nassert v and sum(v) >= 8 * len(b), \"Measure the validation part in evaluation mode, after each epoch.\"\nassert H[0][\"loss\"] > H[-1][\"loss\"], \"The loss does not go down.\"\nassert .3 < H[0][\"loss\"] < 12, \"The loss is not the mean of the epoch.\"\nassert not m.training, \"At the end, the model should be in evaluation mode.\"\ns = [r[\"val_accuracy\"] for r in H]\nassert all(0 <= q <= 1 for q in s), \"The accuracy should be between 0 and 1.\"\ngot = accuracy(m, X[b], y[b])\nassert abs(got - max(s)) < 1e-6, f\"The best epoch has {max(s):.3f}, but the model at the end has {got:.3f}. Load the weights of the best epoch, and copy them with copy.deepcopy.\"\ntorch.manual_seed(1); m = net(); q = accuracy\nG = fit(m, X[a], y[a], X[b], y[b], 6, rate=.3); s = [r[\"val_accuracy\"] for r in G]\nassert abs(accuracy(m, X[b], y[b]) - max(s)) < 1e-6, \"With a very big rate, the last epoch is not the best. The model should still get the weights of the best epoch.\"\nsave_model(\"zz.pt\", m, names, 16)\nassert os.path.exists(\"zz.pt\"), \"save_model does not write the file.\"\nd = torch.load(\"zz.pt\"); os.remove(\"zz.pt\")\nassert set(d) >= {\"weights\", \"names\", \"size\"}, \"The file should contain a dict with the keys weights, names and size.\"\nassert list(d[\"names\"]) == list(names) and d[\"size\"] == 16, \"names or size is not saved correctly.\"\nn = net(); n.load_state_dict(d[\"weights\"]); n.eval()\nwith torch.no_grad(): assert torch.allclose(n(X[:5]), m(X[:5])), \"The weights in the file do not give the same answers.\"\n",
"practice": [
{
"h": "<ol><li><code>fit(model, X, y, X_val, y_val, epochs, rate=0.003, batch=16, seed=0)</code>:</li></ol><p>   - at each epoch: training mode, shuffled batches, Adam and cross-entropy. Then evaluation mode, and the accuracy on the validation part.    - return a list with one dict per epoch: <code>{&quot;loss&quot;: mean loss, &quot;val_accuracy&quot;: ...}</code> (floats)    - at the end, the model has the weights of the <strong>best epoch</strong> (the first one if two are equal), and it is in evaluation mode</p><ol start=\"2\"><li><code>save_model(path, model, names, size)</code> saves a dict with the keys <code>&quot;weights&quot;</code>, <code>&quot;names&quot;</code> and <code>&quot;size&quot;</code>.</li></ol>"
}
],
"hints": [
"<code>torch.manual_seed(seed)</code> one time, then <code>torch.randperm(len(X))</code> at each epoch.",
"Start with <code>best = -1</code>. After each epoch: <code>if accuracy &gt; best:</code> keep <code>copy.deepcopy(model.state_dict())</code>.",
"After the loop: <code>model.load_state_dict(best_weights)</code>, then <code>model.eval()</code>."
],
"quiz": [
{
"q": "Which weights do you keep?",
"right": "those of the best epoch, as a real copy",
"wrong": [
"those of the last epoch",
"those of the first epoch"
],
"see": 2,
"why": "Without <code>deepcopy</code>, your best weights are always the last ones."
},
{
"q": "What do you save with the weights?",
"right": "the names of the classes and the size of the images",
"wrong": [
"all the photos",
"the validation accuracy of each photo"
],
"see": 0,
"why": "The next program needs them."
},
{
"q": "Why is the validation score a little too optimistic?",
"right": "you chose the epoch with it",
"wrong": [
"the photos are too easy",
"the network saw these photos in the training"
],
"see": 3,
"why": "A test part, used one time, is honest."
}
],
"summary": [
{
"h": "<p>Train, measure on the validation after each epoch, and keep the best epoch. Save everything for the next program.</p><h3>What to remember</h3><ul><li>Use <code>deepcopy</code> for the best weights, or you keep the last ones.</li><li>Save the weights, the names of the classes and the size of the images.</li><li>You chose the epoch with the validation, so its score is a little too good. Only a test part is honest.</li></ul>"
}
]
},
"Leaffliction::build::Predict the disease of one leaf": {
"level": 2,
"overview": [
{
"h": "<p>The last program receives one photo and says the name of the disease. It must do <strong>exactly</strong> the same preparation as the training.</p><p>Most of the bugs here give no error. The program runs, but the answers are bad.</p>"
}
],
"course": [
{
"h": "<h3>The same preparation, step by step</h3><div class=\"scroll\"><table><tr><th>Step</th><th>If you forget it</th></tr><tr><td>BGR → RGB</td><td>orange rust becomes blue</td></tr><tr><td>the same size</td><td>an error, or other answers</td></tr><tr><td>divide by 255</td><td>the numbers are 255 times too big</td></tr><tr><td><code>permute</code> to (3, H, W)</td><td>an error, or a destroyed image</td></tr><tr><td>add the batch axis</td><td>an error about the shape</td></tr><tr><td><code>model.eval()</code></td><td>the batch norm uses this one photo</td></tr></table></div><p>The best solution: <strong>one function</strong>, imported by the two programs. Then they cannot be different.</p><h3>From scores to a probability</h3><p><strong>Example: the name and the probability</strong></p>"
},
{
"c": "import torch\n\nnames = [\"Black_rot\", \"healthy\", \"rust\", \"scab\"]\nscores = torch.tensor([[0.3, 4.1, 1.2, 2.0]])\nprobabilities = torch.softmax(scores, dim=1)[0]\nbest = int(probabilities.argmax())\nprint(names[best], f\"{probabilities[best].item():.1%}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>healthy 83.3%</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>softmax</code> changes the 4 scores into probabilities. <code>[0]</code> takes the first photo.</li><li><code>argmax</code> gives the position of the biggest one: 1, so healthy.</li><li><code>.1%</code> writes 0.833 as 83.3%.</li></ul><h3>Be careful with this number</h3><p>98% does not mean \"right 98 times out of 100\". Networks are often too sure. And if you give a photo of a cat, the network still answers one of the 4 diseases: it has no answer \"I do not know\".</p><h3>Show the result</h3><p>The subject asks for the original photo, the transformed photo, and the prediction. Put the two photos side by side, and the name of the class under them. Read your subject for the exact form.</p>"
}
],
"begin": "import torch\nfrom torch import nn\nfrom leaf_tools import accuracy, load_folder, train\n\ntorch.manual_seed(0)\nX, y, names = load_folder(\"leaves\", 32)\n\n# write your code here\n",
"solved": [
{
"h": "<p>A photo goes into a small network in two ways: once prepared correctly, and once with BGR. How different are the answers?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Train quickly</strong> on the leaves, with RGB.</li><li><strong>Take the photos of rust.</strong> Their orange spots become blue in BGR.</li><li><strong>Compare the accuracy</strong> with the right channels and with the exchanged channels.</li><li><strong>No error appears.</strong> Only the accuracy tells you that something is wrong.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\nfrom leaf_tools import accuracy, load_folder, train\n\n# the same random numbers each time\ntorch.manual_seed(0)\n# the photos as tensors, in RGB\nX, y, names = load_folder(\"leaves\", 32)\n# two blocks, then the answer for 4 classes\nmodel = nn.Sequential(\n    nn.Conv2d(3, 8, 3, padding=1), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2),\n    nn.Conv2d(8, 16, 3, padding=1), nn.BatchNorm2d(16), nn.ReLU(), nn.MaxPool2d(2),\n    nn.Flatten(), nn.Linear(1024, 4),\n)\n# train it\ntrain(model, X, y, epochs=12)\n# prepared in the right way\nprint(\"with RGB:\", round(accuracy(model, X, y), 2))\n# flip(1) turns the channels around: RGB becomes BGR\nprint(\"with BGR:\", round(accuracy(model, X.flip(1), y), 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>with RGB: 0.74\nwith BGR: 0.43</pre></div></div>"
},
{
"h": "<p>These are the training photos, so the first number is too optimistic. Here we only compare the two.</p>"
}
],
"starter": "import cv2\nimport torch\nfrom torch import nn\n\nclass Net(nn.Module):\n    def __init__(self, classes):\n        super().__init__()\n        self.features = nn.Sequential(\n            nn.Conv2d(3, 8, 3, padding=1), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2),\n            nn.Conv2d(8, 16, 3, padding=1), nn.BatchNorm2d(16), nn.ReLU(),\n        )\n        self.fc = nn.Linear(16, classes)\n\n    def forward(self, x):\n        return self.fc(self.features(x).mean(dim=(2, 3)))\n\ndef prepare(path, size):\n    pass\n\ndef load_model(path):\n    pass\n\ndef predict(photo_path, model_path):\n    pass\n\n\nnames = [\"Apple_Black_rot\", \"Apple_healthy\", \"Apple_rust\", \"Apple_scab\"]\ntorch.save({\"weights\": Net(4).state_dict(), \"names\": names, \"size\": 32}, \"model.pt\")\nprint(predict(\"leaves/Apple_rust/001.png\", \"model.pt\"))\n",
"tests": "import cv2, os, torch, numpy as np\nfrom torch import nn\np = \"leaves/Apple_rust/003.png\"\nr = prepare(p, 24)\nassert r is not None, \"prepare returns nothing yet.\"\nassert tuple(r.shape) == (1, 3, 24, 24), f\"prepare should return the shape (1, 3, 24, 24), but it returns {tuple(r.shape)}.\"\nim = cv2.resize(cv2.imread(p)[:, :, ::-1].copy(), (24, 24), interpolation=cv2.INTER_AREA)\nw = torch.tensor(im).permute(2, 0, 1).float()[None] / 255\nassert r.dtype == torch.float32 and r.max() <= 1, \"The values should be float32, from 0 to 1.\"\nassert not torch.allclose(r, w.flip(1), atol=.01), \"The channels are in the order BGR. Convert to RGB.\"\nassert torch.allclose(r, w, atol=.01), \"The values are not right. Check the resize (INTER_AREA) and the order of the axes (permute).\"\nopen(\"zz_text.png\", \"w\").write(\"not an image\")\nfor bad in (\"zz_text.png\", \"zz_nothing.png\"):\n    try: prepare(bad, 24)\n    except ValueError as e: assert bad in str(e), \"Put the path in the message of the ValueError.\"\n    except Exception as e: raise AssertionError(f\"For a file that is not an image, raise a ValueError. Now there is a {type(e).__name__}. cv2.imread returns None.\") from None\n    else: raise AssertionError(\"For a file that is not an image, raise a ValueError.\")\nos.remove(\"zz_text.png\")\ntorch.manual_seed(5); m = Net(3); m.train()\nfrom leaf_tools import load_folder\nX, y, _ = load_folder(\"leaves\", 24)\nfor _ in range(15): m(X[torch.randperm(140)[:32]])\nwith torch.no_grad(): m.fc.weight *= 12\nm.eval(); N = [\"one\", \"two\", \"three\"]\ntorch.save({\"weights\": m.state_dict(), \"names\": N, \"size\": 24}, \"zz.pt\")\nl = load_model(\"zz.pt\")\nassert l is not None, \"load_model returns nothing yet.\"\nassert len(l) == 3 and list(l[1]) == N and l[2] == 24, \"load_model should return (model, names, size), read from the file.\"\nassert not l[0].training, \"The model should be in evaluation mode. Call model.eval().\"\nseen = set()\nfor q in (\"leaves/Apple_rust/003.png\", \"leaves/Apple_healthy/004.png\", \"leaves/Apple_Black_rot/005.png\", \"leaves/Apple_scab/006.png\"):\n    im = cv2.resize(cv2.imread(q)[:, :, ::-1].copy(), (24, 24), interpolation=cv2.INTER_AREA)\n    with torch.no_grad(): s = torch.softmax(m(torch.tensor(im).permute(2, 0, 1).float()[None] / 255), 1)[0]\n    r = predict(q, \"zz.pt\")\n    assert r is not None, \"predict returns nothing yet.\"\n    assert isinstance(r, tuple) and len(r) == 2 and isinstance(r[0], str), \"predict should return a tuple: (name, probability).\"\n    assert r[0] == N[int(s.argmax())], f\"The class is not right for {q}: {r[0]} instead of {N[int(s.argmax())]}. Did you load the weights?\"\n    assert isinstance(r[1], float) and abs(r[1] - s.max().item()) < .01, f\"The probability should be {s.max().item():.3f}, but it is {r[1]}. Use softmax, and return a Python float.\"\nos.remove(\"zz.pt\")\n",
"practice": [
{
"h": "<p><code>Net(classes)</code> is the network of the training. The file of the model is a dict with the keys <code>&quot;weights&quot;</code>, <code>&quot;names&quot;</code> and <code>&quot;size&quot;</code>, as in the last lesson.</p><ol><li><code>prepare(path, size)</code> reads a photo and returns a tensor of the shape (1, 3, size, size): RGB, resized with <code>cv2.INTER_AREA</code>, float from 0 to 1. If the file cannot be read as an image, raise a <code>ValueError</code> with the path in the message.</li><li><code>load_model(path)</code> returns <code>(model, names, size)</code>, with the model ready to predict.</li><li><code>predict(photo_path, model_path)</code> returns <code>(name, probability)</code>: the name of the class, and a float from 0 to 1.</li></ol>"
}
],
"hints": [
"<code>cv2.imread(path)</code> returns <code>None</code> if it cannot read the file. Test this first.",
"<code>model = Net(len(saved[&quot;names&quot;]))</code>, then <code>model.load_state_dict(saved[&quot;weights&quot;])</code>, then <code>model.eval()</code>.",
"In <code>predict</code>: <code>with torch.no_grad():</code>, then <code>torch.softmax(scores, dim=1)[0]</code>."
],
"quiz": [
{
"q": "How do you make sure that the preparation is the same as in the training?",
"right": "one function that both programs import",
"wrong": [
"write it again from memory",
"use a smaller photo"
],
"see": 0,
"why": "Then the two cannot be different."
},
{
"q": "You give a photo of a cat. What does the network say?",
"right": "one of the 4 diseases",
"wrong": [
"\"I do not know\"",
"\"cat\""
],
"see": 2,
"why": "It can only choose one of its classes."
},
{
"q": "The network says 98%. What does it mean?",
"right": "not much about being right, networks are often too sure",
"wrong": [
"it is right 98 times out of 100",
"98% of the leaf is sick"
],
"see": 2,
"why": "Be careful with this number."
}
],
"summary": [
{
"h": "<p>Prepare the photo exactly like in the training, then take the class with the biggest score.</p><h3>What to remember</h3><ul><li>Use one function for the preparation, and import it in the two programs.</li><li>The network always answers one of its classes, also for a photo of a cat.</li><li>98% does not mean that it is right. Networks are often too sure.</li></ul>"
}
]
},
"Leaffliction::build::Pass 90% accuracy on validation images": {
"level": 2,
"overview": [
{
"h": "<p>The goal of the project: more than 90% right answers on photos that the network never saw. For the real project, the subject asks for a validation part of at least 100 images. Check your subject.</p><p>Here you put everything together, and your model is tested on leaves that are in no folder.</p>"
}
],
"course": [
{
"h": "<h3>A method, not luck</h3><p>Do not change things at random. Compare the <strong>training</strong> and the <strong>validation</strong> accuracy:</p><div class=\"scroll\"><table><tr><th>Training</th><th>Validation</th><th>The problem</th><th>What to do</th></tr><tr><td>70%</td><td>68%</td><td>the network did not learn enough</td><td>more epochs, a bigger network, another rate</td></tr><tr><td>99%</td><td>80%</td><td>overfitting</td><td>augmentation, more photos, dropout</td></tr><tr><td>95%</td><td>94%</td><td>none</td><td>stop, and save the model</td></tr><tr><td>60%</td><td>85%</td><td>strange</td><td>look for a bug, for example no <code>eval()</code></td></tr></table></div><h3>Look at the errors</h3><p>The confusion matrix shows which classes are exchanged:</p><p><strong>Example: which classes are mixed?</strong></p>"
},
{
"c": "import numpy as np\n\nnames = [\"rot\", \"healthy\", \"rust\", \"scab\"]\ntruth = np.array([0] * 7 + [1] * 12 + [2] * 3 + [3] * 6)\nguess = np.array([0] * 7 + [1] * 12 + [2, 2, 0] + [3, 3, 3, 3, 1, 1])\nmatrix = np.zeros((4, 4), dtype=int)\nnp.add.at(matrix, (truth, guess), 1)\nprint(\"lines: truth, columns: guess\")\nprint(names)\nprint(matrix)\nprint(\"accuracy:\", round(np.trace(matrix) / matrix.sum(), 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>lines: truth, columns: guess\n[&#x27;rot&#x27;, &#x27;healthy&#x27;, &#x27;rust&#x27;, &#x27;scab&#x27;]\n[[ 7  0  0  0]\n [ 0 12  0  0]\n [ 1  0  2  0]\n [ 0  2  0  4]]\naccuracy: 0.893</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each row is the truth, and each column is the guess.</li><li><code>np.add.at(matrix, (truth, guess), 1)</code> adds 1 in the right place for each photo.</li><li>Last row: 4 scabs are found, and 2 are seen as healthy.</li><li><code>np.trace</code> adds the numbers from the top left to the bottom right: 25 right answers of 28 give 0.893.</li></ul><p>Here, 2 leaves with scab are seen as healthy. So look at these 2 photos. Are the spots too small after the resize? Then use bigger images.</p><h3>How sure is your score?</h3><p>With 28 validation photos, one photo is 3.6%. With 100 photos, 90% can easily be 85% or 95% with other photos. This is why the subject asks for many images.</p><h3>Ideas, in this order</h3><ol><li>Check the data and the preparation: show 10 images just before they enter the network</li><li>Augmentation, and enough epochs for it</li><li>A smaller learning rate at the end of the training</li><li>A better network: batch norm, one more block</li><li>Transfer learning, if your subject allows it</li></ol><h3>For the evaluation</h3><p>Your repository usually contains a <strong>signature</strong> (sha1) of the zip file with your dataset and your model, and not the zip itself. If one byte changes, the signature is different. Make it at the very end, and keep a copy of the file.</p>"
}
],
"begin": "import cv2\nimport numpy as np\n\nsizes = [64, 32, 16, 8]          # try them on leaves/Apple_rust/001.png and the others\n\n# write your code here\n",
"solved": [
{
"h": "<p>Which size of image is needed? Look at the smallest thing that is important.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The smallest sign</strong> is a rust spot. On a photo of 64 × 64, it is about 2 to 5 pixels wide.</li><li><strong>At 32 × 32,</strong> it is still 1 or 2 pixels. At 16 × 16, it is about 1 pixel or less, mixed with the green.</li><li><strong>Measure:</strong> how strong is the orange that stays, at each size?</li><li><strong>Choose</strong> the smallest size where the sign is still clear. Small images are much faster: half the size means 4 times fewer pixels.</li></ol>"
}
],
"solution": [
{
"c": "# OpenCV, for the images\nimport cv2\n# NumPy, for the arrays\nimport numpy as np\n\n# the sizes to test\nfor size in (64, 32, 16, 8):\n    # the result of each photo\n    strongest = []\n    # 16 photos with rust\n    for i in range(1, 17):\n        # read the photo in RGB\n        image = cv2.cvtColor(cv2.imread(f\"leaves/Apple_rust/{i:03}.png\"), cv2.COLOR_BGR2RGB)\n        # make it smaller\n        small = cv2.resize(image, (size, size), interpolation=cv2.INTER_AREA).astype(int)\n        strongest.append((small[:, :, 0] - small[:, :, 1]).max())      # red minus green\n    # when the photo is too small, the orange disappears\n    print(f\"{size:2} x {size:2}: strongest orange {np.mean(strongest):.0f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>64 x 64: strongest orange 95\n32 x 32: strongest orange 88\n16 x 16: strongest orange 44\n 8 x  8: strongest orange 4</pre></div></div>"
}
],
"starter": "import glob\nimport os\nimport cv2\nimport numpy as np\nimport torch\nfrom torch import nn\n\ndef prepare_images(images):\n    pass\n\ndef train_leaves(folder):\n    pass\n\n\nmodel = train_leaves(\"leaves\")\n",
"tests": "import re, torch, numpy as np, leaf_maker as L\nassert not re.search(r\"leaf_maker|leaf_tools\", code), \"Write the training loop yourself, without leaf_tools, and use only the photos of the folder.\"\nassert \"model\" in globals() and model is not None, \"train_leaves returns nothing yet.\"\nassert isinstance(model, torch.nn.Module), \"train_leaves should return the trained network.\"\nassert not model.training, \"Return the network in evaluation mode: model.eval().\"\nim, y, names = L.new_leaves(40, 2027); keep = im.copy()\nx = prepare_images(im)\nassert x is not None, \"prepare_images returns nothing yet.\"\nassert isinstance(x, torch.Tensor) and x.ndim == 4 and x.shape[:2] == (160, 3), f\"prepare_images should return the shape (160, 3, size, size), but it returns {tuple(np.shape(x))}.\"\nassert (im == keep).all(), \"You changed the images that you received.\"\nwith torch.no_grad(): s = model(x)\nassert s.shape == (160, 4), f\"The network should return (160, 4), but it returns {tuple(s.shape)}.\"\ng = s.argmax(1).numpy(); acc = (g == y).mean()\npart = \", \".join(f\"{n[6:]} {(g[y == i] == i).mean():.0%}\" for i, n in enumerate(names))\nassert acc > .9, f\"Accuracy on 160 new leaves: {acc:.1%}. You need more than 90%. By class: {part}.\"\n",
"practice": [
{
"h": "<p>Build your complete training. Everything is allowed that you learned, but write the training loop yourself (no <code>leaf_tools</code>).</p><ol><li><code>prepare_images(images)</code>: from a NumPy array (N, 64, 64, 3), <code>uint8</code>, RGB, to the tensor that your network wants. You choose the size.</li><li><code>train_leaves(folder)</code> reads the photos of the folder, trains a network, and returns it in evaluation mode. The classes are in alphabetical order.</li><li>Your program must end with a variable <code>model</code>: the trained network.</li></ol><p>The test makes 160 new leaves and calls <code>model(prepare_images(images))</code>. You need <strong>more than 90%</strong>. The training and the test together have 20 seconds, so stay under 12 seconds.</p>"
}
],
"hints": [
"Images of 32 × 32 and three blocks (8, 16, 16 filters: convolution, batch norm, ReLU, max pooling), then a flatten and a Linear layer, are enough.",
"Augment each batch on the tensor: <code>x.flip(3)</code> is a mirror, <code>x.flip(2)</code> is up and down, <code>x.permute(0, 1, 3, 2)</code> exchanges the two directions. Use them at random, one time out of two.",
"About 24 epochs with Adam and a rate of 0.003. Divide the rate by 6 after 16 epochs: <code>for group in optimizer.param_groups: group[&quot;lr&quot;] /= 6</code>."
],
"quiz": [
{
"q": "Training 99% and validation 80%. What do you do?",
"right": "augmentation or dropout",
"wrong": [
"a bigger network",
"more epochs"
],
"see": 0,
"why": "This is overfitting."
},
{
"q": "Which picture shows the classes that are exchanged?",
"right": "the confusion matrix",
"wrong": [
"the learning curve",
"the pie chart"
],
"see": 1,
"why": "Then look at exactly these photos."
},
{
"q": "With 28 validation photos, one photo changes the score by 3.6%. What do you conclude?",
"right": "use many more photos",
"wrong": [
"the model is bad",
"the score is exact"
],
"see": 2,
"why": "This is why the subject asks for many images."
}
],
"summary": [
{
"h": "<p>Look at the curves and at the mistakes, find the reason, and change one thing.</p><h3>What to remember</h3><ul><li>Training high and validation low: augmentation, dropout or more photos.</li><li>The confusion matrix shows which classes are exchanged. Open these photos.</li><li>With few validation photos, the score moves by luck. Use at least 100.</li></ul>"
}
]
}
});
