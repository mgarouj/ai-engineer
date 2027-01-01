// Made by build.py from step3/*.md. Edit those files, not this one.
Object.assign(LESSONS, {
"multilayer-perceptron::Neural networks::Neuron: weights and bias": {
"level": 3,
"overview": [
{
"h": "<p>A <strong>neuron</strong> is a small calculation. It takes some numbers, multiplies each one by a <strong>weight</strong>, adds everything, then adds a <strong>bias</strong>.</p><p>You already know it: it is the <code>theta1 * x + theta0</code> of your first project, with new names. A neural network is many of these, connected together.</p>"
}
],
"course": [
{
"h": "<h3>The formula</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>z = w1 * x1 + w2 * x2 + ... + b</pre></div></div>"
},
{
"h": "<ul><li><strong>x</strong>: the inputs, for example the radius and the texture of a tumor.</li><li><strong>w</strong>: one weight per input. A big weight means \"this input is important\". A negative weight means \"this input says no\".</li><li><strong>b</strong>: the bias. It moves the limit, even when all the inputs are 0.</li></ul><p><strong>Example: one neuron, two ways</strong></p>"
},
{
"c": "import numpy as np\n\nx = np.array([2.0, 3.0])\nw = np.array([0.5, -1.0])\nb = 4.0\nprint(2 * 0.5 + 3 * -1 + 4)\nprint(x @ w + b)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>2.0\n2.0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>By hand: 2 × 0.5 + 3 × (-1) + 4 = 2.</li><li><code>x @ w</code> does the products and the sum, and <code>+ b</code> adds the bias. We get the same 2.</li></ul><p>The two lines give the same number. <code>@</code> is the dot product of step 1.</p><h3>A neuron makes a decision</h3><p>Say that the neuron answers \"yes\" if z is more than 0. Then the weights and the bias draw a line that cuts the plane in two, like the decision boundary of dslr.</p><h3>One neuron is not enough</h3><p>Take this rule, called <strong>XOR</strong>: \"yes\" if exactly one of the two inputs is 1. No straight line separates the yes from the no, so one neuron can never learn it. Two layers of neurons can. This is why we build networks.</p><h3>Many examples at once</h3><p>Put one example per row in a table X. Then <code>X @ w + b</code> gives one z per row, with no loop.</p>"
}
],
"begin": "import numpy as np\n\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\nw, b = np.array([0, 0]), 0          # find the right numbers\n\n# write your code here\n",
"solved": [
{
"h": "<p>Choose by hand the weights and the bias of a neuron that says \"yes\" only if <strong>both</strong> inputs are 1 (the inputs are 0 or 1). This is called an AND gate.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The two inputs have the same importance</strong>, so give them the same weight: 1 and 1.</li><li><strong>Compute the sum</strong> for the four cases: 0, 1, 1 and 2.</li><li><strong>Only the 2 must be more than 0.</strong> The bias must bring 1 below 0 and keep 2 above 0. So b is between −2 and −1: take −1.5.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# all the possible inputs\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\n# each input adds 1, and the bias asks for more than 1.5\nw, b = np.array([1, 1]), -1.5\n# X @ w + b calculates the four z together\nfor x, z in zip(X, X @ w + b):\n    # above 0 is yes: only for (1, 1)\n    print(x, \"z =\", z, \"yes\" if z > 0 else \"no\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[0 0] z = -1.5 no\n[0 1] z = -0.5 no\n[1 0] z = -0.5 no\n[1 1] z = 0.5 yes</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef neuron(X, w, b):\n    pass\n\nor_w, or_b = np.array([0, 0]), 0\nnot_w, not_b = np.array([0]), 0\n\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\nprint(neuron(X, or_w, or_b))\n",
"tests": "import numpy as np\nr = neuron(np.array([[1., 2.], [3., 4.], [0., 0.]]), np.array([10., 1.]), 5.)\nassert r is not None, \"neuron returns nothing yet.\"\nassert np.shape(r) == (3,), f\"There are 3 examples, so return 3 numbers. Your shape is {np.shape(r)}.\"\nassert np.allclose(r, [17, 39, 5]), f\"I expected [17, 39, 5], but I got {np.asarray(r)}.\"\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\nz = X @ np.array(or_w) + or_b\nassert z[0] <= 0, \"OR: with 0 and 0 the answer must be no, so z must not be more than 0.\"\nassert (z[1:] > 0).all(), \"OR: with at least one 1, z must be more than 0.\"\nz = np.array([[0], [1]]) @ np.array(not_w) + not_b\nassert z[0] > 0, \"NOT: with the input 0, the answer must be yes. Only the bias can do that.\"\nassert z[1] <= 0, \"NOT: with the input 1, the answer must be no. Try a negative weight.\"\n",
"practice": [
{
"h": "<ol><li>Write <code>neuron(X, w, b)</code>. X is a table with one example per row. It returns one z per row.</li><li>Choose <code>or_w</code> (two weights) and <code>or_b</code> for an OR gate: \"yes\" (z &gt; 0) if <strong>at least one</strong> input is 1.</li><li>Choose <code>not_w</code> (one weight) and <code>not_b</code> for a NOT gate: \"yes\" if the input is 0, \"no\" if it is 1.</li></ol>"
}
],
"hints": [
"<code>X @ w + b</code> is enough for the function.",
"For OR, the sums are 0, 1, 1 and 2. Only the 0 must finish below 0.",
"For NOT, the weight is negative and the bias is positive."
],
"quiz": [
{
"q": "The inputs are 2 and 3, the weights are 1 and −1, and the bias is 4. What is z?",
"right": "3",
"wrong": [
"5",
"9"
],
"see": 0,
"why": "2 × 1 + 3 × (−1) + 4 = 3."
},
{
"q": "What does a negative weight say?",
"right": "this input pushes to \"no\"",
"wrong": [
"this input is not used",
"the neuron has a bug"
],
"see": 0,
"why": "A big positive weight pushes to \"yes\"."
},
{
"q": "Why can one neuron not learn XOR?",
"right": "no straight line separates the yes from the no",
"wrong": [
"XOR needs more than two inputs",
"the bias is always 0"
],
"see": 2,
"why": "Two layers of neurons can do it."
}
],
"summary": [
{
"h": "<p>A neuron multiplies each input by a weight, adds everything, and adds a bias. It is the line of your first project, with more inputs.</p><h3>What to remember</h3><ul><li><code>z = w1*x1 + w2*x2 + b</code>, or <code>x @ w + b</code>.</li><li>A weight says how important an input is, and in which direction it pushes.</li><li>One neuron can only draw a straight boundary. So it cannot learn XOR.</li></ul>"
}
]
},
"multilayer-perceptron::Neural networks::Activation functions: sigmoid, tanh, ReLU": {
"level": 3,
"overview": [
{
"h": "<p>After the sum, each neuron passes its z through an <strong>activation function</strong>: a curve, not a straight line.</p><p>Without this curve, a network of 100 layers can do nothing more than one layer. The curve gives the network its power.</p>"
}
],
"course": [
{
"h": "<h3>Why a curve is necessary</h3><p>Two layers with no activation: first <code>z = 2x + 1</code>, then <code>y = 3z + 4</code>. Replace z: <code>y = 6x + 7</code>. It is one straight line again. A line of a line is always a line.</p><h3>The three functions</h3><div class=\"scroll\"><table><tr><th>Name</th><th>Formula</th><th>Output</th><th>Used for</th></tr><tr><td>Sigmoid</td><td>1 / (1 + e^−z)</td><td>0 to 1</td><td>the output, for a yes or no</td></tr><tr><td>Tanh</td><td>(e^z − e^−z) / (e^z + e^−z)</td><td>−1 to 1</td><td>hidden layers, older networks</td></tr><tr><td>ReLU</td><td>z if z &gt; 0, else 0</td><td>0 and more</td><td>hidden layers, the usual first choice</td></tr></table></div><p><strong>Example: three activation functions</strong></p>"
},
{
"c": "import numpy as np\n\nz = np.array([-10.0, -1.0, 0.0, 1.0, 10.0])\nprint(\"sigmoid\", (1 / (1 + np.exp(-z))).round(3))\nprint(\"tanh   \", np.tanh(z).round(3))\nprint(\"relu   \", np.maximum(0, z))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>sigmoid [0.    0.269 0.5   0.731 1.   ]\ntanh    [-1.    -0.762  0.     0.762  1.   ]\nrelu    [ 0.  0.  0.  1. 10.]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The sigmoid puts everything between 0 and 1.</li><li>tanh puts everything between -1 and 1.</li><li><code>np.maximum(0, z)</code> is ReLU: the negative numbers become 0, and the others do not change.</li></ul><h3>Their slopes</h3><p>To learn, the network needs the slope of these curves. All three are easy:</p><ul><li><strong>Sigmoid:</strong> <code>s * (1 - s)</code>, where s is the sigmoid. The maximum is only 0.25.</li><li><strong>Tanh:</strong> <code>1 - t * t</code>, where t is the tanh. The maximum is 1.</li><li><strong>ReLU:</strong> 1 if z &gt; 0, else 0. (At exactly 0 there is a corner. Everybody uses 0.)</li></ul><p>When z is far from 0, the slope of the sigmoid and of the tanh is almost 0. The neuron almost stops learning. We say that it is <strong>saturated</strong>. The ReLU does not have this problem on the positive side, and it is very fast to compute.</p><h3>A dead ReLU</h3><p>If z is negative for every example, the output is always 0 and the slope is always 0. This neuron never learns again. A smaller learning rate usually avoids it.</p>"
}
],
"begin": "import numpy as np\n\nx = np.array([-1, 0, 0.5, 1, 1.5, 2, 3])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Show with a few ReLU neurons that a sum of corners can make a new shape: build a \"hat\" that goes up from 0 to 1, then down from 1 to 2, and is 0 everywhere else.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Start to go up at 0:</strong> <code>relu(x)</code> has the slope 1.</li><li><strong>At 1, the slope must change from 1 to −1.</strong> So remove 2: <code>- 2 * relu(x - 1)</code>.</li><li><strong>At 2, the slope must go back to 0.</strong> So add 1: <code>+ relu(x - 2)</code>.</li><li><strong>Conclusion:</strong> three neurons made a shape that no line can make. With more neurons, you can follow any curve.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a negative number becomes 0\nrelu = lambda z: np.maximum(0, z)\n# the values to test\nx = np.array([-1, 0, 0.5, 1, 1.5, 2, 3])\n# the first one goes up from 0, the second turns down at 1, the third stops the fall\n# at 2\nprint(relu(x) - 2 * relu(x - 1) + relu(x - 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[0.  0.  0.5 1.  0.5 0.  0. ]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef sigmoid(z):\n    pass\n\ndef sigmoid_slope(z):\n    pass\n\ndef tanh_slope(z):\n    pass\n\ndef relu(z):\n    pass\n\ndef relu_slope(z):\n    pass\n\n\nprint(relu(np.array([-2.0, 0.0, 3.0])))\n",
"tests": "import numpy as np\nz = np.array([[-3., -.5, 0.], [.5, 2., 4.]])\ns = 1 / (1 + np.exp(-z))\nfor name, f, want in [(\"sigmoid\", sigmoid, s), (\"sigmoid_slope\", sigmoid_slope, s * (1 - s)), (\"tanh_slope\", tanh_slope, 1 - np.tanh(z) ** 2), (\"relu\", relu, np.maximum(0, z)), (\"relu_slope\", relu_slope, (z > 0) * 1.0)]:\n    before = z.copy()\n    r = f(z)\n    assert r is not None, f\"{name} returns nothing yet.\"\n    assert np.shape(r) == z.shape, f\"{name} should keep the shape {z.shape}, but it gives {np.shape(r)}.\"\n    assert np.array_equal(z, before), f\"{name} changed the array that it received. Return a new one.\"\n    assert np.allclose(np.asarray(r, dtype=float), want), f\"{name}: for z = {z[0]} I expected {want[0].round(3)}, but I got {np.asarray(r)[0]}.\"\n",
"practice": [
{
"h": "<p>Write five functions. Each one receives a NumPy array z and returns an array of the same shape:</p><ul><li><code>sigmoid(z)</code> and <code>sigmoid_slope(z)</code></li><li><code>tanh_slope(z)</code> (you can use <code>np.tanh</code>)</li><li><code>relu(z)</code> and <code>relu_slope(z)</code></li></ul>"
}
],
"hints": [
"<code>np.maximum(0, z)</code> compares each value with 0. <code>np.max</code> is another function.",
"In <code>sigmoid_slope</code>, call your <code>sigmoid</code> once and keep the result.",
"<code>(z &gt; 0).astype(float)</code> gives 1 and 0."
],
"quiz": [
{
"q": "What happens in a network with no activation function?",
"right": "all the layers together are only one straight line",
"wrong": [
"it learns faster",
"it can learn only photos"
],
"see": 0,
"why": "A line of a line is always a line."
},
{
"q": "What is ReLU of −3?",
"right": "0",
"wrong": [
"−3",
"3"
],
"see": 1,
"why": "ReLU keeps positive numbers, and gives 0 for the others."
},
{
"q": "When does a sigmoid neuron almost stop learning?",
"right": "when z is far from 0",
"wrong": [
"when z is 0",
"when the bias is small"
],
"see": 2,
"why": "There its slope is almost 0. We say that it is saturated."
},
{
"q": "What is a dead ReLU?",
"right": "a neuron that always gives 0 and never learns again",
"wrong": [
"a neuron without a bias",
"a neuron of the output layer"
],
"see": 3,
"why": "Its z is negative for every example, so its slope is always 0."
}
],
"summary": [
{
"h": "<p>The activation is a curve after each layer. Without it, many layers together are only one straight line.</p><h3>What to remember</h3><ul><li><strong>ReLU:</strong> keeps positive numbers, and gives 0 for the others. The usual choice in the hidden layers.</li><li><strong>Sigmoid:</strong> from 0 to 1. <strong>Tanh:</strong> from −1 to 1. Far from 0, their slope is almost 0, so they learn slowly.</li><li>A dead ReLU gives 0 for every example, and never learns again.</li></ul>"
}
]
},
"multilayer-perceptron::Neural networks::Layers: input, hidden, output": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>layer</strong> is a group of neurons that receive the same inputs. The outputs of one layer are the inputs of the next one.</p><p>A network with one or more <strong>hidden</strong> layers is a <strong>multilayer perceptron</strong>, the name of your project.</p>"
}
],
"course": [
{
"h": "<h3>The three kinds</h3><ul><li><strong>Input layer:</strong> your features. No calculation, only the numbers.</li><li><strong>Hidden layers:</strong> the layers in the middle. They build new features from the old ones.</li><li><strong>Output layer:</strong> the answer. For two classes (malignant, benign) you can use two neurons.</li></ul><p>\"4 → 16 → 16 → 2\" means 4 features, two hidden layers of 16 neurons, and 2 outputs.</p><h3>One layer is one matrix</h3><p>Each neuron has its own list of weights. Put these lists side by side, one <strong>column</strong> per neuron, and you get the matrix W:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>X  has the shape (examples, inputs)\nW  has the shape (inputs, neurons)\nb  has the shape (neurons,)\nZ = X @ W + b  has the shape (examples, neurons)</pre></div></div>"
},
{
"h": "<p><strong>Example: follow the shapes in a layer</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\nX = rng.normal(size=(5, 4))\nW = rng.normal(size=(4, 16))\nb = np.zeros(16)\nprint((X @ W + b).shape)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(5, 16)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>X has 5 examples with 4 features. W connects 4 inputs to 16 neurons.</li><li>(5, 4) @ (4, 16) gives (5, 16): 16 results for each example.</li><li><code>b</code> has 16 numbers, one for each neuron. Broadcasting adds it to every row.</li></ul><p>The two numbers in the middle must be the same: (5, <strong>4</strong>) @ (<strong>4</strong>, 16). The result keeps the outside: (5, 16).</p><p>Some courses put W the other way. Both are right. Choose one and write it in your code as a comment.</p><h3>Count the parameters</h3><p>A layer has <code>inputs × neurons</code> weights and <code>neurons</code> biases. For 4 → 16: 4 × 16 + 16 = 80.</p><h3>How many layers and neurons?</h3><p>There is no formula. Start small, for example two layers of 16 to 32 neurons, and look at the validation. A network that is too big can learn the training data by heart.</p>"
}
],
"begin": "sizes = [30, 24, 24, 2]\n\n# write your code here\n",
"solved": [
{
"h": "<p>How many parameters are there in 30 → 24 → 24 → 2?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Take the sizes two by two:</strong> (30, 24), (24, 24), (24, 2).</li><li><strong>For each pair:</strong> <code>inputs * neurons + neurons</code>, which is <code>(inputs + 1) * neurons</code>.</li><li><strong>Add them:</strong> 744 + 600 + 50.</li></ol>"
}
],
"solution": [
{
"c": "# the sizes of the layers\nsizes = [30, 24, 24, 2]\n# the sum starts at 0\ntotal = 0\n# each layer with the next one\nfor n_in, n_out in zip(sizes, sizes[1:]):\n    # one weight for each connection, one bias for each output\n    n = n_in * n_out + n_out\n    # print this layer\n    print(f\"{n_in} -> {n_out}: {n}\")\n    # add it to the total\n    total += n\n# all the parameters\nprint(\"total:\", total)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>30 -&gt; 24: 744\n24 -&gt; 24: 600\n24 -&gt; 2: 50\ntotal: 1394</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef shapes(sizes):\n    pass\n\ndef count_parameters(sizes):\n    pass\n\ndef can_connect(weights):\n    pass\n\n\nprint(shapes([4, 16, 2]))\nprint(count_parameters([4, 16, 2]))\n",
"tests": "import numpy as np\nr = shapes([4, 16, 2])\nassert r is not None, \"shapes returns nothing yet.\"\nassert list(r) == [((4, 16), (16,)), ((16, 2), (2,))], f\"For [4, 16, 2] I expected [((4, 16), (16,)), ((16, 2), (2,))], but I got {r}.\"\nassert len(shapes([30, 24, 24, 24, 2])) == 4, \"5 sizes make 4 layers with weights. The input layer has no weights.\"\nassert count_parameters([4, 16, 2]) == 114, f\"[4, 16, 2] has 114 parameters, but you found {count_parameters([4, 16, 2])}. Did you count the biases?\"\nassert count_parameters([30, 24, 24, 2]) == 1394, \"The count is wrong for [30, 24, 24, 2]. It should be 1394.\"\nz = lambda *s: np.zeros(s)\nassert can_connect([z(4, 16), z(16, 8), z(8, 2)]) is True, \"4→16, 16→8, 8→2 can be connected.\"\nassert can_connect([z(4, 16), z(8, 2)]) is False, \"The first layer gives 16 numbers but the second one waits for 8.\"\nassert can_connect([z(4, 2)]) is True, \"One layer alone is always fine.\"\n",
"practice": [
{
"h": "<p><code>sizes</code> is a list such as <code>[4, 16, 16, 2]</code>.</p><ol><li><code>shapes(sizes)</code> returns one tuple per layer: the shape of W, then the shape of b. For <code>[4, 16, 2]</code>: <code>[((4, 16), (16,)), ((16, 2), (2,))]</code>.</li><li><code>count_parameters(sizes)</code> returns the total number of weights and biases.</li><li><code>can_connect(weights)</code> receives a list of W matrices. It returns <code>True</code> if each one can follow the one before it, else <code>False</code>.</li></ol>"
}
],
"hints": [
"<code>zip(sizes, sizes[1:])</code> gives the pairs (4, 16), (16, 2).",
"A tuple with one element needs a comma: <code>(16,)</code>.",
"Two layers fit when <code>A.shape[1] == B.shape[0]</code>."
],
"quiz": [
{
"q": "X has the shape (5, 4), and the layer has 16 neurons. What is the shape of W?",
"right": "(4, 16)",
"wrong": [
"(5, 16)",
"(16, 5)"
],
"see": 1,
"why": "(inputs, neurons). Then (5, 4) @ (4, 16) gives (5, 16)."
},
{
"q": "How many parameters has a layer from 4 inputs to 3 neurons?",
"right": "15",
"wrong": [
"12",
"7"
],
"see": 2,
"why": "4 × 3 = 12 weights, and 3 biases."
},
{
"q": "What do the hidden layers do?",
"right": "they build new features from the old ones",
"wrong": [
"they hide the data",
"they only copy the inputs"
],
"see": 0,
"why": "The input layer has no calculation, and the output layer gives the answer."
}
],
"summary": [
{
"h": "<p>A layer is a group of neurons with the same inputs. Its outputs are the inputs of the next layer.</p><h3>What to remember</h3><ul><li>W has the shape (inputs, neurons), and b has one number for each neuron.</li><li>(5, <strong>4</strong>) @ (<strong>4</strong>, 16) gives (5, 16): 5 examples, 16 new features.</li><li>Parameters of a layer = inputs × neurons + neurons.</li><li>The hidden layers build new features. The output layer gives the answer.</li></ul>"
}
]
},
"multilayer-perceptron::Neural networks::Weight initialization": {
"level": 2,
"overview": [
{
"h": "<p>Before the training, the weights need a first value. This choice looks unimportant, but a bad one can stop the learning completely.</p><p>The rule: small <strong>random</strong> weights, with a size that depends on the number of inputs. The biases can start at 0.</p>"
}
],
"course": [
{
"h": "<h3>Why not zero?</h3><p>In your first project, theta started at 0 and it was fine. In a network it is a disaster. If two neurons of a layer have the same weights, they compute the same thing, they receive the same correction, and they stay equal <strong>forever</strong>. 16 neurons then work like only one.</p><p>Random values make the neurons different from the start.</p><h3>Why the size matters</h3><p>Look at the numbers after 10 layers, for three different sizes of weights:</p><p><strong>Example: the size of the first weights</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\nfor name, size in [(\"too small\", 0.05), (\"too big\", 0.5), (\"He\", np.sqrt(2 / 100))]:\n    A = rng.normal(size=(200, 100))\n    for _ in range(10):\n        A = np.maximum(0, A @ rng.normal(0, size, (100, 100)))\n    print(f\"{name:10} after 10 layers: {A.std():.6f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>too small  after 10 layers: 0.000022\ntoo big    after 10 layers: 334899.323032\nHe         after 10 layers: 0.594144</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We send random data through 10 layers, and we look at how big the numbers are at the end.</li><li>With 0.05, almost nothing is left: 0.000022.</li><li>With 0.5, the numbers explode: 334899.</li><li><code>np.sqrt(2 / 100)</code> is the He method for 100 inputs. The numbers keep a normal size: 0.59.</li></ul><p>Too small: the signal disappears. Too big: it explodes. With the good size, it keeps a normal size, even after 10 layers.</p><h3>The two famous rules</h3><div class=\"scroll\"><table><tr><th>Name</th><th>Std of the weights</th><th>With</th></tr><tr><td>He</td><td>sqrt(2 / inputs)</td><td>ReLU</td></tr><tr><td>Xavier (Glorot)</td><td>sqrt(2 / (inputs + outputs))</td><td>sigmoid, tanh</td></tr></table></div><p>The idea: a neuron adds many numbers. The more inputs it has, the smaller each weight must be, so the sum keeps a normal size. The 2 of He is there because ReLU deletes about half of the values.</p>"
}
],
"begin": "import numpy as np\n\nrng = np.random.default_rng(0)\nX = rng.normal(size=(50, 3))\ny = X[:, 0] * X[:, 1]\n\ndef one_step(W, v):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(\"same start:\\n\", one_step(np.full((3, 2), 0.5), np.full(2, 0.5)).round(3))\nprint(\"random start:\\n\", one_step(rng.normal(size=(3, 2)), rng.normal(size=2)).round(3))\n",
"solved": [
{
"h": "<p>Show with an experiment that two neurons with the same first weights stay the same after a training step.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>One hidden layer with 2 neurons</strong>, all the weights equal to 0.5.</li><li><strong>Compute the correction</strong> of each neuron. It depends on its input, its output and the weight that leaves it. Everything is equal.</li><li><strong>Do one step</strong> and print the weights: the two columns are still equal.</li><li><strong>Do it again</strong> with random weights: the columns are different.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# 50 examples with 3 features\nX = rng.normal(size=(50, 3))\n# something to learn\ny = X[:, 0] * X[:, 1]\n\n# one training step for the weights W\ndef one_step(W, v):\n    # the outputs of the hidden neurons\n    H = np.tanh(X @ W)\n    # guess − right answer\n    error = H @ v - y\n    # the gradient of W, with the chain rule\n    correction = X.T @ (error[:, None] * v * (1 - H ** 2)) / len(y)\n    # go in the opposite direction\n    return W - 0.1 * correction\n\n# the two columns stay the same: two neurons that do one job\nprint(\"same start:\\n\", one_step(np.full((3, 2), 0.5), np.full(2, 0.5)).round(3))\n# the two columns are different\nprint(\"random start:\\n\", one_step(rng.normal(size=(3, 2)), rng.normal(size=2)).round(3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>same start:\n [[0.495 0.495]\n [0.494 0.494]\n [0.493 0.493]]\nrandom start:\n [[-0.284  0.082]\n [-0.848 -0.511]\n [-0.016 -1.485]]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef init_network(sizes, seed=0):\n    pass\n\n\nfor W, b in init_network([4, 16, 2]) or []:\n    print(W.shape, b.shape, W.std())\n",
"tests": "import numpy as np\nr = init_network([4, 16, 2], 0)\nassert r is not None, \"init_network returns nothing yet.\"\nassert len(r) == 2 and all(len(x) == 2 for x in r), \"[4, 16, 2] needs two layers, and each layer is a pair (W, b).\"\nassert [np.shape(W) for W, _ in r] == [(4, 16), (16, 2)], f\"The shapes of W should be (4, 16) and (16, 2). You have {[np.shape(W) for W, _ in r]}.\"\nassert [np.shape(b) for _, b in r] == [(16,), (2,)], \"b has one number per neuron: (16,) and (2,).\"\nassert all((b == 0).all() for _, b in r), \"The biases should start at 0.\"\nbig = init_network([200, 300, 300, 300], 1)\nfor (W, _), n in zip(big, (200, 300, 300)):\n    assert abs(W.mean()) < 0.01, \"The mean of the weights should be about 0. Use normal values, positive and negative.\"\n    assert abs(W.std() / np.sqrt(2 / n) - 1) < 0.05, f\"With {n} inputs the std should be about {np.sqrt(2 / n):.3f}, but it is {W.std():.3f}. Divide by the number of inputs.\"\nassert not np.allclose(big[1][0], big[2][0]), \"Two layers have the same weights. Create the generator once, before the loop.\"\nassert np.array_equal(init_network([4, 16, 2], 0)[0][0], r[0][0]), \"The same seed must give the same weights.\"\nassert not np.array_equal(init_network([4, 16, 2], 5)[0][0], r[0][0]), \"Another seed must give other weights.\"\n",
"practice": [
{
"h": "<p>Write <code>init_network(sizes, seed)</code>. It returns a list with one <code>(W, b)</code> per layer.</p><ul><li>W has the shape (inputs, neurons), with random normal values and the He size: a std of <code>sqrt(2 / inputs)</code></li><li>b is full of zeros</li><li>the same seed gives the same network</li><li>two layers with the same shape must <strong>not</strong> have the same weights</li></ul>"
}
],
"hints": [
"<code>rng = np.random.default_rng(seed)</code>, once, before the loop.",
"<code>rng.normal(0, size, (n_in, n_out))</code> gives normal values with the std <code>size</code>.",
"<code>np.zeros(n_out)</code> for b."
],
"quiz": [
{
"q": "All the weights of a layer start at 0. What goes wrong?",
"right": "all its neurons stay equal forever",
"wrong": [
"the loss is 0 at once",
"the network has no output"
],
"see": 0,
"why": "They compute the same thing and receive the same correction."
},
{
"q": "The first weights are too big. What happens after many layers?",
"right": "the numbers explode",
"wrong": [
"the numbers disappear",
"nothing"
],
"see": 1,
"why": "With too small weights, the signal disappears."
},
{
"q": "Which rule is made for ReLU?",
"right": "He",
"wrong": [
"Xavier",
"zeros"
],
"see": 2,
"why": "The 2 in its formula is there because ReLU deletes about half of the values."
}
],
"summary": [
{
"h": "<p>Start with small random weights. Their size depends on the number of inputs.</p><h3>What to remember</h3><ul><li>All weights at 0: the neurons of a layer stay equal for ever.</li><li>Too big: the numbers explode. Too small: the signal disappears.</li><li>Use <strong>He</strong> with ReLU, and <strong>Xavier</strong> with tanh or sigmoid. The biases can start at 0.</li></ul>"
}
]
},
"multilayer-perceptron::Neural networks::Feedforward": {
"level": 2,
"overview": [
{
"h": "<p><strong>Feedforward</strong> (or the forward pass) is the way from the features to the answer. The numbers go through the layers, one after the other.</p><p>For each layer: multiply, add the bias, apply the activation. That is all a network does when it predicts.</p>"
}
],
"course": [
{
"h": "<h3>The loop</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>A = X\nfor each layer:\n    Z = A @ W + b\n    A = activation(Z)\nthe last A is the answer</pre></div></div>"
},
{
"h": "<p><strong>Example: two layers by hand</strong></p>"
},
{
"c": "import numpy as np\n\nrelu = lambda z: np.maximum(0, z)\nX = np.array([[1.0, 2.0]])\nW1, b1 = np.array([[1.0, -1.0], [0.5, 2.0]]), np.array([0.0, -1.0])\nW2, b2 = np.array([[1.0], [3.0]]), np.array([0.5])\n\nZ1 = X @ W1 + b1\nA1 = relu(Z1)\nZ2 = A1 @ W2 + b2\nprint(\"Z1\", Z1, \"A1\", A1, \"Z2\", Z2)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Z1 [[2. 2.]] A1 [[2. 2.]] Z2 [[8.5]]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>First layer, first neuron: 1 × 1 + 2 × 0.5 + 0 = 2. Second neuron: 1 × (-1) + 2 × 2 - 1 = 2.</li><li>Both are positive, so ReLU changes nothing.</li><li>Last layer: 2 × 1 + 2 × 3 + 0.5 = 8.5.</li></ul><p>Check the first neuron by hand: 1 × 1 + 2 × 0.5 + 0 = 2.</p><h3>The last layer is different</h3><p>The hidden layers use ReLU (or tanh). The last layer must give an answer, so its activation depends on the question:</p><div class=\"scroll\"><table><tr><th>Question</th><th>Last activation</th></tr><tr><td>a price</td><td>nothing</td></tr><tr><td>yes or no</td><td>sigmoid, 1 neuron</td></tr><tr><td>one class among several</td><td>softmax, 1 neuron per class</td></tr></table></div><p>Never put a ReLU on the last layer: it would delete all the negative scores.</p><h3>Keep the values in the middle</h3><p>To predict, you only need the last A. To <strong>learn</strong>, you need the A of every layer. So during the training, save them in a list.</p>"
}
],
"begin": "import numpy as np\n\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\n\n# find the right numbers\nW1, b1 = np.array([[0, 0], [0, 0]]), np.array([0, 0])\nW2, b2 = np.array([[0], [0]]), np.array([0])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Build by hand a network with one hidden layer that solves XOR: \"yes\" if exactly one of the two inputs is 1. One neuron alone cannot do it.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Say it with simple pieces:</strong> XOR is \"at least one\" but not \"both\".</li><li><strong>First hidden neuron:</strong> <code>relu(x1 + x2)</code> gives 0, 1, 1, 2.</li><li><strong>Second hidden neuron:</strong> <code>relu(x1 + x2 - 1)</code> gives 0, 0, 0, 1. It sees only \"both\".</li><li><strong>Output:</strong> first − 2 × second gives 0, 1, 1, 0.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# all the possible inputs\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\n# neuron 1 counts the inputs that are 1, neuron 2 says if both are 1\nW1, b1 = np.array([[1, 1], [1, 1]]), np.array([0, -1])\n# the count, minus 2 times \"both\"\nW2, b2 = np.array([[1], [-2]]), np.array([0])\n\n# the hidden layer, with ReLU\nhidden = np.maximum(0, X @ W1 + b1)\n# look at the hidden values\nprint(\"hidden:\\n\", hidden)\n# the answer: 0, 1, 1, 0\nprint(\"answer:\", (hidden @ W2 + b2).ravel())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>hidden:\n [[0 0]\n [1 0]\n [1 0]\n [2 1]]\nanswer: [0 1 1 0]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef forward(X, layers):\n    pass\n\n\nX = np.array([[1.0, 2.0]])\nlayers = [\n    (np.array([[1.0, -1.0], [0.5, 2.0]]), np.array([0.0, -1.0])),\n    (np.array([[1.0], [3.0]]), np.array([0.5])),\n]\nprint(forward(X, layers))\n",
"tests": "import numpy as np\nL = [(np.array([[1., -1.], [.5, 2.]]), np.array([0., -1.])), (np.array([[1.], [3.]]), np.array([.5]))]\nr = forward(np.array([[1., 2.]]), L)\nassert r is not None, \"forward returns nothing yet.\"\nassert len(r) == 3, f\"With 2 layers the list has 3 arrays: X, the hidden layer, the output. You have {len(r)}.\"\nassert np.allclose(r[0], [[1, 2]]), \"The first element of the list is X.\"\nassert np.allclose(r[1], [[2, 2]]), f\"The hidden layer should be [[2, 2]], but it is {r[1]}.\"\nassert np.allclose(r[2], [[8.5]]), f\"The output should be [[8.5]], but it is {r[2]}.\"\nrng = np.random.default_rng(0)\ns = [3, 8, 8, 8, 2]\nL = [(rng.normal(size=(a, b)), rng.normal(size=b)) for a, b in zip(s, s[1:])]\nX = rng.normal(size=(20, 3))\nr = forward(X, L)\nA = X\nfor i, (W, b) in enumerate(L):\n    A = A @ W + b\n    if i < 3: A = np.maximum(0, A)\n    assert np.shape(r[i + 1]) == A.shape, f\"The shape of layer {i + 1} should be {A.shape}, but it is {np.shape(r[i + 1])}.\"\n    assert np.allclose(r[i + 1], A), f\"The values of layer {i + 1} are wrong.\" + (\" The last layer has no ReLU.\" if i == 3 else \" Do the hidden layers use ReLU?\")\n",
"practice": [
{
"h": "<p>Write <code>forward(X, layers)</code>. <code>layers</code> is a list of <code>(W, b)</code>, any number of them.</p><ul><li>use ReLU after every layer <strong>except the last one</strong>: the last layer returns its Z</li><li>return the list of all the values: X first, then the output of each layer. For 2 layers, the list has 3 arrays.</li></ul>"
}
],
"hints": [
"Start with <code>values = [X]</code>. In the loop, <code>values[-1]</code> is the output of the layer before.",
"<code>for i, (W, b) in enumerate(layers)</code> lets you know if it is the last one.",
"The last one is <code>i == len(layers) - 1</code>."
],
"quiz": [
{
"q": "What does each layer do, in the right order?",
"right": "multiply by W, add b, apply the activation",
"wrong": [
"apply the activation, multiply by W, add b",
"add b, apply the activation, multiply by W"
],
"see": 0,
"why": "The output of one layer is the input of the next one."
},
{
"q": "You must choose one class among four. Which last activation do you use?",
"right": "softmax",
"wrong": [
"ReLU",
"nothing"
],
"see": 1,
"why": "One neuron per class, and the probabilities add up to 1."
},
{
"q": "Why do we keep the output of every layer during the training?",
"right": "the learning needs them",
"wrong": [
"to print them",
"to make the prediction faster"
],
"see": 2,
"why": "To predict, only the last one is needed."
}
],
"summary": [
{
"h": "<p>Feedforward is the way from the features to the answer, one layer after the other.</p><h3>What to remember</h3><ul><li>In each layer: multiply by W, add b, apply the activation.</li><li>At the end: softmax to choose one class among many.</li><li>During the training, keep the output of each layer, because the backpropagation needs it.</li></ul>"
}
]
},
"multilayer-perceptron::Neural networks::Softmax": {
"level": 3,
"overview": [
{
"h": "<p>The last layer gives one score per class, for example <code>[2.0, 1.0, -1.0]</code>. <strong>Softmax</strong> turns these scores into probabilities: all positive, with a sum of 1.</p><p>The highest score receives the highest probability.</p>"
}
],
"course": [
{
"h": "<h3>The formula</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>p_i = e^(z_i) / (sum of e^(z) for all the classes)</pre></div></div>"
},
{
"h": "<ol><li>The exponential makes every score positive.</li><li>The division makes the sum equal to 1.</li></ol><p><strong>Example 1: scores become probabilities</strong></p>"
},
{
"c": "import numpy as np\n\nz = np.array([2.0, 1.0, -1.0])\ne = np.exp(z)\nprint(\"exp:\", e.round(3))\nprint(\"softmax:\", (e / e.sum()).round(3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>exp: [7.389 2.718 0.368]\nsoftmax: [0.705 0.259 0.035]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>np.exp</code> makes every score positive: even -1 becomes 0.368.</li><li>We divide by the sum: 7.389 / 10.475 = 0.705.</li><li>The three results add up to 1 (here 0.999, because they are rounded).</li></ul><h3>Only the differences count</h3><p>Add 100 to all the scores: the result does not change. This is useful, because of the next problem.</p><h3>The overflow problem</h3><p><code>e^1000</code> is too big for a computer. It becomes <code>inf</code>, and <code>inf / inf</code> is <code>nan</code>. The solution: remove the biggest score first. The biggest becomes 0, the others are negative, and nothing explodes.</p><p><strong>Example 2: scores that are too big</strong></p>"
},
{
"c": "import numpy as np\n\nz = np.array([1000.0, 999.0])\nz = z - z.max()\ne = np.exp(z)\nprint(e / e.sum())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[0.73105858 0.26894142]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>z - z.max()</code> changes [1000, 999] into [0, -1]. Now <code>exp</code> gives normal numbers.</li><li>The result is 0.73 and 0.27. It is the same as without the trick, because only the differences count.</li></ul><h3>Softmax or sigmoid?</h3><p>With two classes, a softmax on the scores <code>[z0, z1]</code> gives for class 1 exactly <code>sigmoid(z1 - z0)</code>. The sigmoid is the small version for two classes.</p><p>In dslr you had four separate sigmoids, and their sum was not 1. Here the classes share 100% between them.</p>"
}
],
"begin": "import numpy as np\n\nall_scores = [[3, 3], [3, 1], [30, 10]]\n\n# write your code here\n",
"solved": [
{
"h": "<p>The scores are <code>[3, 3]</code>, then <code>[3, 1]</code>, then <code>[30, 10]</code>. Guess the probabilities before you compute them. What does a multiplication of the scores do?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong><code>[3, 3]</code>:</strong> equal scores, so 0.5 and 0.5.</li><li><strong><code>[3, 1]</code>:</strong> the difference is 2, and e² is about 7.4. So the first one is about 7.4 times more probable: 0.88 and 0.12.</li><li><strong><code>[30, 10]</code>:</strong> the difference is 20. The first one is almost 1.</li><li><strong>Conclusion:</strong> bigger scores mean a more confident network.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the three lists of scores\nfor scores in ([3, 3], [3, 1], [30, 10]):\n    # an array, for the maths\n    z = np.array(scores, dtype=float)\n    # e to the power of each score, and minus the max so that the numbers stay small\n    e = np.exp(z - z.max())\n    # divide by the sum: the total is 1\n    print(scores, (e / e.sum()).round(4))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[3, 3] [0.5 0.5]\n[3, 1] [0.8808 0.1192]\n[30, 10] [1. 0.]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef softmax(Z):\n    pass\n\ndef predict(Z):\n    pass\n\n\nZ = np.array([[2.0, 1.0, -1.0], [0.0, 0.0, 0.0]])\nprint(softmax(Z))\n",
"tests": "import numpy as np\nZ = np.array([[2., 1., -1.], [0., 0., 0.], [-5., 3., 3.]])\nkeep = Z.copy()\nr = softmax(Z)\nassert r is not None, \"softmax returns nothing yet.\"\nassert np.shape(r) == (3, 3), f\"The shape should stay (3, 3), but it is {np.shape(r)}.\"\nassert np.array_equal(Z, keep), \"Your function changed Z. Make a new array: Z = Z - ...\"\nassert np.allclose(r.sum(axis=1), 1), f\"The sum of each row should be 1, but the sums are {r.sum(axis=1).round(3)}. Use axis=1 and keepdims=True.\"\ne = np.exp(Z)\nassert np.allclose(r, e / e.sum(1, keepdims=True)), \"The rows have a sum of 1, but the values are wrong.\"\nbig = softmax(np.array([[1000., 999.], [-1000., -1001.]]))\nassert np.isfinite(big).all(), \"With a score of 1000 you get nan. Remove the maximum of each row first.\"\nassert np.allclose(big, [[.7310586, .2689414]] * 2), \"The result is wrong for big scores. Remove the maximum of each ROW, not of the full table.\"\np = predict(Z[:1])\nassert p is not None, \"predict returns nothing yet.\"\nassert np.array_equal(np.asarray(predict(np.array([[2., 1., -1.], [0., 5., 1.], [-3., -2., -1.]]))), [0, 1, 2]), \"predict should return the position of the biggest score of each row: [0, 1, 2] here.\"\n",
"practice": [
{
"h": "<ol><li>Write <code>softmax(Z)</code>. Z has the shape (examples, classes). Each <strong>row</strong> of the result has a sum of 1. It must work with a score of 1000.</li><li>Write <code>predict(Z)</code>. It returns the number of the best class for each row.</li></ol>"
}
],
"hints": [
"<code>Z.max(axis=1, keepdims=True)</code> keeps a column, so the subtraction works row by row.",
"The same <code>axis=1, keepdims=True</code> for the sum.",
"<code>argmax(axis=1)</code> for <code>predict</code>."
],
"quiz": [
{
"q": "What is true for the result of a softmax?",
"right": "all the numbers are positive, and their sum is 1",
"wrong": [
"the biggest number is always 1",
"the numbers are between −1 and 1"
],
"see": 0,
"why": "The highest score receives the highest probability."
},
{
"q": "You add 100 to all the scores. What changes in the probabilities?",
"right": "nothing",
"wrong": [
"they are 100 times bigger",
"the smallest one wins"
],
"see": 1,
"why": "Only the differences count."
},
{
"q": "How do you avoid <code>nan</code> with very big scores?",
"right": "subtract the biggest score first",
"wrong": [
"divide the scores by 2",
"remove the biggest class"
],
"see": 2,
"why": "The biggest becomes 0, and nothing explodes."
}
],
"summary": [
{
"h": "<p>Softmax changes a list of scores into probabilities. They are all positive, and their sum is 1.</p><h3>What to remember</h3><ul><li>Take <code>exp</code> of each score, then divide by the total.</li><li>The biggest score always gets the biggest probability.</li><li>Subtract the biggest score first. The result is the same, and nothing explodes.</li></ul>"
}
]
},
"multilayer-perceptron::Neural networks::Cross-entropy loss": {
"level": 3,
"overview": [
{
"h": "<p>The <strong>loss</strong> measures how wrong the network is. For classes, we use the <strong>cross-entropy</strong>: look only at the probability given to the <strong>right</strong> class, and take −log of it.</p><p>It is the log loss of dslr, for any number of classes.</p>"
}
],
"course": [
{
"h": "<h3>One example</h3><div class=\"scroll\"><table><tr><th>Probability of the right class</th><th>Loss</th></tr><tr><td>1</td><td>0</td></tr><tr><td>0.9</td><td>0.11</td></tr><tr><td>0.5</td><td>0.69</td></tr><tr><td>0.01</td><td>4.6</td></tr></table></div><p>A sure and wrong answer costs a lot.</p><h3>Many examples</h3><p>Take the mean of the losses. To pick the right probability in each row, NumPy accepts two lists of positions:</p><p><strong>Example: the loss of three examples</strong></p>"
},
{
"c": "import numpy as np\n\nP = np.array([[0.7, 0.2, 0.1],\n              [0.1, 0.8, 0.1],\n              [0.3, 0.3, 0.4]])\ny = np.array([0, 1, 0])\nright = P[np.arange(3), y]\nprint(\"right classes:\", right)\nprint(\"loss:\", -np.log(right).mean())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>right classes: [0.7 0.8 0.3]\nloss: 0.594597099859626</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>P[np.arange(3), y]</code> takes one value in each row: row 0 column 0, row 1 column 1, row 2 column 0.</li><li>So we get the probability of the right class: 0.7, 0.8 and 0.3.</li><li>The loss is the mean of their <code>-log</code>: 0.59. The 0.3 costs the most.</li></ul><h3>With two classes</h3><p>Your subject gives a formula called <strong>binary cross-entropy</strong>, with p the probability of class 1:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>loss = - mean( y * log(p) + (1 - y) * log(1 - p) )</pre></div></div>"
},
{
"h": "<p>It is the same number. If y is 1, only <code>log(p)</code> stays. If y is 0, only <code>log(1 - p)</code> stays, and this is the probability of the other class.</p><h3>A beautiful surprise</h3><p>We put softmax and cross-entropy together for one more reason. The slope of the loss for each score Z is simply:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>P - Y        (Y is 1 for the right class, 0 for the others)</pre></div></div>"
},
{
"h": "<p>Probability minus truth. It is the same shape as the \"guess minus real\" of your first project. You will use it in the backpropagation.</p><h3>A first check</h3><p>Before the training, a network knows nothing. With 2 classes the loss should be near <code>log(2) = 0.69</code>. With 10 classes, near <code>log(10) = 2.3</code>. If your first loss is very different, look for a bug, or for weights that are too big.</p>"
}
],
"begin": "import numpy as np\n\nz, right = np.array([2.0, 1.0, -1.0]), 1\nh = 1e-6\n\ndef softmax(z):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(\"P - Y:      \", (softmax(z) - np.eye(3)[right]).round(4))\n\n# now calculate the same slopes with small steps of h, and compare\n",
"solved": [
{
"h": "<p>Check with small steps that the slope of the loss is really <code>P - Y</code>.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Take some scores</strong> and compute the loss.</li><li><strong>Add a very small h</strong> to one score, and compute the loss again.</li><li><strong>The slope</strong> is the change of the loss divided by h, like in the derivative lesson.</li><li><strong>Compare</strong> with <code>P - Y</code>.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# scores into probabilities\ndef softmax(z):\n    # e to the power of each score\n    e = np.exp(z - z.max())\n    # divide by the sum\n    return e / e.sum()\n\n# the scores, and the place of the right answer\nz, right = np.array([2.0, 1.0, -1.0]), 1\n# −log of the probability of the right answer\nloss = lambda z: -np.log(softmax(z)[right])\n# a very small step\nh = 1e-6\n# move each score a little, and look how the loss changes\nslopes = [(loss(z + h * np.eye(3)[i]) - loss(z)) / h for i in range(3)]\n# the slopes with small steps\nprint(\"small steps:\", np.round(slopes, 4))\n# the formula: the two lines are the same\nprint(\"P - Y:      \", (softmax(z) - np.eye(3)[right]).round(4))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>small steps: [ 0.7054 -0.7405  0.0351]\nP - Y:       [ 0.7054 -0.7405  0.0351]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef cross_entropy(P, y):\n    pass\n\ndef score_gradient(P, y):\n    pass\n\n\nP = np.array([[0.7, 0.3], [0.2, 0.8]])\ny = np.array([0, 1])\nprint(cross_entropy(P, y))\nprint(score_gradient(P, y))\n",
"tests": "import numpy as np\nP = np.array([[.7, .2, .1], [.1, .8, .1], [.3, .3, .4]]); y = np.array([0, 1, 0])\nkeep = P.copy()\nr = cross_entropy(P, y)\nassert r is not None, \"cross_entropy returns nothing yet.\"\nassert np.ndim(r) == 0, \"Return one number: the mean of the losses.\"\nwant = -np.log([.7, .8, .3]).mean()\nassert abs(r - want) < 1e-9, f\"I expected {want:.4f}, but I got {r:.4f}. Use only the probability of the right class, then the mean.\"\nbad = cross_entropy(np.array([[1., 0.]]), np.array([1]))\nassert np.isfinite(bad) and bad > 30, \"A probability of 0 for the right class should give a big loss (about 34.5), not inf.\"\ng = score_gradient(P, y)\nassert g is not None, \"score_gradient returns nothing yet.\"\nassert np.shape(g) == (3, 3), f\"The gradient has the shape of P, (3, 3), but yours is {np.shape(g)}.\"\nassert np.array_equal(P, keep), \"Your function changed P. Work on a copy.\"\nassert not np.allclose(g, P - np.eye(3)[y]), \"Do not forget to divide by the number of examples, because the loss is a mean.\"\nassert np.allclose(g, (P - np.eye(3)[y]) / 3), \"The gradient is (P - Y) / n, where Y is 1 only for the right class.\"\n",
"practice": [
{
"h": "<p>P has the shape (examples, classes), and y contains the number of the right class of each example.</p><ol><li><code>cross_entropy(P, y)</code> returns the mean loss. A probability of 0 must not give <code>inf</code>: use at least 1e-15.</li><li><code>score_gradient(P, y)</code> returns <code>(P - Y) / n</code>, with the shape of P. n is the number of examples.</li></ol>"
}
],
"hints": [
"<code>P[np.arange(len(y)), y]</code> picks one value per row.",
"<code>np.clip(values, 1e-15, 1)</code> before the log.",
"For Y: copy P, remove 1 at the positions of the right classes, then divide by <code>len(y)</code>."
],
"quiz": [
{
"q": "Which probability does the cross-entropy look at?",
"right": "the one of the right class",
"wrong": [
"the biggest one",
"the smallest one"
],
"see": 0,
"why": "Then it takes −log of it."
},
{
"q": "What is the slope of the loss for the scores?",
"right": "<code>P - Y</code>",
"wrong": [
"<code>P * Y</code>",
"<code>log(P)</code>"
],
"see": 3,
"why": "Probability minus truth, for softmax with cross-entropy."
},
{
"q": "There are 10 classes, and the training has not started. Which loss is normal?",
"right": "about 2.3",
"wrong": [
"about 0",
"about 10"
],
"see": 4,
"why": "log(10) = 2.3. If it is very different, look for a bug."
}
],
"summary": [
{
"h": "<p>The cross-entropy looks only at the probability of the right class, and takes −log of it.</p><h3>What to remember</h3><ul><li>Sure and right: almost 0. Sure and wrong: very big.</li><li>With softmax, its slope for the scores is simple: <code>P - Y</code>.</li><li>Before the training, it must be near log(number of classes). Else look for a bug.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Chain rule": {
"level": 3,
"overview": [
{
"h": "<p>The loss depends on the output, the output depends on z, and z depends on the weight. How does the loss change when you change the weight?</p><p>The <strong>chain rule</strong> answers: multiply the slopes along the chain. All the learning of neural networks comes from this one idea.</p>"
}
],
"course": [
{
"h": "<h3>The idea with gears</h3><p>A turn of the first gear makes 3 turns of the second. A turn of the second makes 2 turns of the third. So a turn of the first makes 3 × 2 = 6 turns of the third. Slopes multiply in the same way.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>y = f(u)  and  u = g(x)\nslope of y for x  =  (slope of y for u) * (slope of u for x)</pre></div></div>"
},
{
"h": "<h3>An example</h3><p>y = (3x + 1)². Call the inside u = 3x + 1.</p><ul><li>The slope of u² is 2u.</li><li>The slope of 3x + 1 is 3.</li><li>So the slope of y is 2u × 3 = 6 (3x + 1).</li></ul><p><strong>Example: check the chain rule</strong></p>"
},
{
"c": "def y(x):\n    return (3 * x + 1) ** 2\n\nx, h = 2, 1e-6\nprint(\"chain rule: \", 6 * (3 * x + 1))\nprint(\"small steps:\", (y(x + h) - y(x)) / h)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>chain rule:  42\nsmall steps: 42.000009003118066</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The formula gives 6 × (3 × 2 + 1) = 42.</li><li>With a very small step, we also get 42. So the formula is right.</li></ul><h3>For one neuron</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>z = w * x + b        slope for w: x        slope for b: 1\na = sigmoid(z)       slope: a * (1 - a)\nL = (a - y)²         slope: 2 * (a - y)\n\ndL/dw = 2 * (a - y) * a * (1 - a) * x\ndL/db = 2 * (a - y) * a * (1 - a) * 1</pre></div></div>"
},
{
"h": "<p>Read <code>dL/dw</code> as \"the slope of L for w\". The two lines share their first part. You compute it once and use it again. This is what makes backpropagation fast.</p><h3>When there are several paths</h3><p>If x influences y by two paths, compute the slope of each path, and <strong>add</strong> them.</p>"
}
],
"begin": "x, y, w = 2, 10, 3\n\n# write your code here\n",
"solved": [
{
"h": "<p>L = (w·x − y)² with x = 2, y = 10 and w = 3. Find dL/dw, then do one step of gradient descent with a learning rate of 0.05.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Name the pieces:</strong> z = w·x = 6, and e = z − y = −4. L = e² = 16.</li><li><strong>The slopes:</strong> dL/de = 2e = −8, de/dz = 1, dz/dw = x = 2.</li><li><strong>Multiply:</strong> −8 × 1 × 2 = −16. Negative: if w goes up, the loss goes down.</li><li><strong>The step:</strong> w = 3 − 0.05 × (−16) = 3.8. The loss becomes (7.6 − 10)² = 5.76. Better than 16.</li></ol>"
}
],
"solution": [
{
"c": "# the numbers of the text\nx, y, w = 2, 10, 3\n# the inside of the square\ne = w * x - y\n# the outside gives 2e, the inside gives x\nslope = 2 * e * x\n# one step in the opposite direction\nnew_w = w - 0.05 * slope\n# print the slope and the new w\nprint(\"slope:\", slope, \"| new w:\", new_w)\n# the loss is much smaller\nprint(\"loss:\", e ** 2, \"->\", round((new_w * x - y) ** 2, 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>slope: -16 | new w: 3.8\nloss: 16 -&gt; 5.76</pre></div></div>"
}
],
"starter": "import math\n\ndef slopes(w, b, x, y):\n    pass\n\n\nprint(slopes(0.5, 0.1, 2.0, 1.0))\n",
"tests": "import math\nassert \"1e-\" not in code, \"Use the chain rule here, not small steps.\"\ndef L(w, b, x, y): return (math.tanh(w * x + b) - y) ** 2\nr = slopes(.5, .1, 2., 1.)\nassert r is not None, \"slopes returns nothing yet.\"\nassert len(r) == 2, \"Return two numbers: dL/dw and dL/db.\"\nh = 1e-6\nfor q in [(.5, .1, 2., 1.), (-1., .3, .7, 0.), (.2, 0., -1.5, .5), (1., 1., 0., 2.)]:\n    w, b, x, y = q\n    dw, db = (L(w + h, b, x, y) - L(w - h, b, x, y)) / (2 * h), (L(w, b + h, x, y) - L(w, b - h, x, y)) / (2 * h)\n    gw, gb = slopes(*q)\n    assert abs(gb - db) < 1e-6, f\"For w, b, x, y = {q}, dL/db should be {db:.5f}, but it is {gb:.5f}.\"\n    assert abs(gw - dw) < 1e-6, f\"For w, b, x, y = {q}, dL/dw should be {dw:.5f}, but it is {gw:.5f}. Its last piece is x.\"\n",
"practice": [
{
"h": "<p>A neuron computes <code>z = w * x + b</code>, then <code>a = tanh(z)</code>, and the loss is <code>L = (a - y) ** 2</code>.</p><p>Write <code>slopes(w, b, x, y)</code>. It returns two numbers: <code>(dL/dw, dL/db)</code>. The slope of tanh is <code>1 - a ** 2</code>. Use the chain rule, not the small steps.</p>"
}
],
"hints": [
"First compute z, then a.",
"The part that both slopes share: <code>2 * (a - y) * (1 - a ** 2)</code>.",
"For w multiply it by x. For b multiply it by 1."
],
"quiz": [
{
"q": "y changes 3 times faster than u, and u changes 2 times faster than x. How fast does y change for x?",
"right": "6 times",
"wrong": [
"5 times",
"1.5 times"
],
"see": 0,
"why": "Multiply the slopes along the chain."
},
{
"q": "<code>z = w * x + b</code>. What is the slope of z for w?",
"right": "x",
"wrong": [
"w",
"1"
],
"see": 2,
"why": "And the slope for b is 1."
},
{
"q": "x influences y by two paths. What do you do with the two slopes?",
"right": "add them",
"wrong": [
"multiply them",
"keep the biggest"
],
"see": 3,
"why": "Along one path you multiply. Between the paths you add."
}
],
"summary": [
{
"h": "<p>To know how a weight changes the loss, multiply the slopes along the way from the weight to the loss.</p><h3>What to remember</h3><ul><li>Along one path: <strong>multiply</strong> the slopes.</li><li>Several paths: <strong>add</strong> their results.</li><li>For <code>z = w * x + b</code>, the slope for w is x, and the slope for b is 1.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Computational graph": {
"level": 1,
"overview": [
{
"h": "<p>A <strong>computational graph</strong> is a drawing of a calculation: each operation is a point, and the arrows show where the numbers go.</p><p>Go forward to compute the result. Go <strong>backward</strong> to compute all the slopes. PyTorch does exactly this for you, and here you build a mini version.</p>"
}
],
"course": [
{
"h": "<h3>Each operation knows only its own slope</h3><div class=\"scroll\"><table><tr><th>Operation</th><th>What goes back to a</th><th>What goes back to b</th></tr><tr><td>c = a + b</td><td>grad of c</td><td>grad of c</td></tr><tr><td>c = a × b</td><td>grad of c × <strong>b</strong></td><td>grad of c × <strong>a</strong></td></tr></table></div><p>An addition copies the gradient. A multiplication exchanges the values.</p><h3>An example by hand</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>a = 2, b = 3, c = 4\nd = a * b = 6\nL = d + c = 10\n\nbackward:\nL: 1                     (we always start with 1)\nd: 1,  c: 1              (addition: copy)\na: 1 * b = 3,  b: 1 * a = 2</pre></div></div>"
},
{
"h": "<p>Check: if a goes up by 0.1, then d goes up by 0.3, and L too. The slope is 3.</p><p><strong>Example: change one input at a time</strong></p>"
},
{
"c": "a, b, c, h = 2, 3, 4, 1e-6\nL = lambda a, b, c: a * b + c\nprint(round((L(a + h, b, c) - L(a, b, c)) / h, 3), round((L(a, b + h, c) - L(a, b, c)) / h, 3), round((L(a, b, c + h) - L(a, b, c)) / h, 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>3.0 2.0 1.0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>a goes up a little: L goes up 3 times more, because b is 3.</li><li>b goes up: 2 times more, because a is 2.</li><li>c goes up: exactly the same, so the slope is 1.</li></ul><h3>The order</h3><p>A point can send its gradient back only when it has received <strong>all</strong> of it. So go through the points in the opposite order of the calculation. This order has a name: topological order.</p><h3>One value used two times</h3><p>In <code>L = a * a</code>, the value a receives two gradients: one from each side. <strong>Add</strong> them: a + a = 2a. In code this means <code>grad += ...</code>, never <code>grad = ...</code>. This is a very common bug.</p>"
}
],
"begin": "a, b, h = 1, 2, 1e-6\n\n# write your code here\n",
"solved": [
{
"h": "<p>Go backward by hand for L = (a + b) × b, with a = 1 and b = 2. Be careful: b is used two times.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Forward:</strong> s = a + b = 3, and L = s × b = 6.</li><li><strong>Start:</strong> the gradient of L is 1.</li><li><strong>The multiplication:</strong> s receives b = 2. And b receives s = 3.</li><li><strong>The addition</strong> copies the 2 of s: a receives 2, and b receives 2 <strong>more</strong>.</li><li><strong>Total:</strong> a has 2, b has 3 + 2 = 5.</li></ol>"
}
],
"solution": [
{
"c": "# the values, and a very small step\na, b, h = 1, 2, 1e-6\n# the function\nL = lambda a, b: (a + b) * b\n# move only a: the slope is b = 2\nprint(\"a:\", round((L(a + h, b) - L(a, b)) / h, 3))\n# move only b: it is used two times, so add two slopes: b + (a + b) = 5\nprint(\"b:\", round((L(a, b + h) - L(a, b)) / h, 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>a: 2.0\nb: 5.0</pre></div></div>"
}
],
"starter": "class Value:\n    def __init__(self, data, parents=()):\n        self.data = data\n        self.grad = 0\n        self.parents = parents\n        self._back = lambda: None\n\n    def __add__(self, other):\n        out = Value(self.data + other.data, (self, other))\n        def back():\n            pass   # add the gradient of out to self.grad and to other.grad\n        out._back = back\n        return out\n\n    def __mul__(self, other):\n        pass\n\n    def backward(self):\n        order, seen = [], set()\n        def visit(v):\n            if v not in seen:\n                seen.add(v)\n                for p in v.parents:\n                    visit(p)\n                order.append(v)\n        visit(self)\n        self.grad = 1\n        for v in reversed(order):\n            v._back()\n\n\na, b, c = Value(2), Value(3), Value(4)\nL = a + b + c\nL.backward()\nprint(L.data, a.grad, b.grad, c.grad)\n",
"tests": "a, b = Value(2.), Value(3.)\nL = a + b\nL.backward()\nassert L.data == 5, \"2 + 3 should give a Value with the data 5.\"\nassert (a.grad, b.grad) == (1, 1), f\"L = a + b: the two gradients should be 1, but they are {a.grad} and {b.grad}.\"\na, b = Value(2.), Value(3.)\nL = a * b\nassert isinstance(L, Value), \"a * b should return a Value.\"\nassert L.data == 6, \"2 * 3 should give 6.\"\nL.backward()\nassert (a.grad, b.grad) == (3, 2), f\"L = a * b with a = 2 and b = 3: the gradients should be 3 and 2, but they are {a.grad} and {b.grad}.\"\na = Value(5.)\nL = a * a\nL.backward()\nassert a.grad == 10, f\"L = a * a with a = 5: the gradient should be 10, but it is {a.grad}. Use += because a receives two gradients.\"\na = Value(5.)\nL = a + a\nL.backward()\nassert a.grad == 2, f\"L = a + a: the gradient should be 2, but it is {a.grad}. Use +=.\"\na, b = Value(1.), Value(2.)\nL = (a + b) * b\nL.backward()\nassert (a.grad, b.grad) == (2, 5), f\"L = (a + b) * b with a = 1 and b = 2: I expected 2 and 5, but I got {a.grad} and {b.grad}.\"\nw, x, b, m = Value(3.), Value(2.), Value(1.), Value(-1.)\ne = w * x + b + m * Value(10.)\nL = e * e\nL.backward()\nassert L.data == 9 and w.grad == -12 and b.grad == -6, \"The gradient is wrong for (w*x + b - 10)²: multiply by out.grad in each _back.\"\n",
"practice": [
{
"h": "<p>Complete the class <code>Value</code>. It remembers how it was made, and it can send the gradients back.</p><ul><li><code>a + b</code> and <code>a * b</code> make a new <code>Value</code>. It keeps its two parents, and a function <code>_back</code> that adds the right gradient to each parent.</li><li><code>backward()</code> is already written: it finds the right order and calls every <code>_back</code>.</li></ul><p>After <code>L.backward()</code>, <code>a.grad</code> must be the slope of L for a.</p>"
}
],
"hints": [
"In the addition: <code>self.grad += out.grad</code> and the same for <code>other</code>.",
"In the multiplication: <code>self.grad += other.data * out.grad</code>, and the opposite for <code>other</code>.",
"Do not forget <code>out._back = back</code> and <code>return out</code>."
],
"quiz": [
{
"q": "<code>c = a × b</code>. What goes back to a?",
"right": "the gradient of c × b",
"wrong": [
"the gradient of c × a",
"the gradient of c"
],
"see": 0,
"why": "A multiplication exchanges the values. An addition copies the gradient."
},
{
"q": "In which order do you go through the points in the backward pass?",
"right": "the opposite of the calculation",
"wrong": [
"the same as the calculation",
"any order"
],
"see": 2,
"why": "A point must first receive all of its gradient."
},
{
"q": "Why do we write <code>grad += ...</code> and not <code>grad = ...</code>?",
"right": "one value can be used several times",
"wrong": [
"it is faster",
"it keeps the gradient positive"
],
"see": 3,
"why": "The gradients of all its uses must be added."
}
],
"summary": [
{
"h": "<p>Draw the calculation as points and arrows. Go forward for the result, and backward for the slopes.</p><h3>What to remember</h3><ul><li>An addition sends the gradient back without a change.</li><li>A multiplication <code>a × b</code> sends gradient × b to a, and gradient × a to b.</li><li>Use <code>+=</code> for the gradients, because one value can be used several times.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Backpropagation": {
"level": 3,
"overview": [
{
"h": "<p><strong>Backpropagation</strong> is the chain rule used on a full network, from the last layer to the first one. In one pass, you get the slope of the loss for <strong>every</strong> weight.</p><p>It is the heart of your project. Take your time here.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>To train, you need the slope of the loss for each weight. The simple way is to change one weight a little, run the network again, and look at the loss. With 10,000 weights, you run the network 10,000 times for <strong>one</strong> step of training.</p><p>Backpropagation gives all the slopes in one pass back. It costs about the same as two or three runs of the network. Without it, nobody could train a big network.</p><h3>By hand, with two weights</h3><p>The smallest network: <code>h = w1 × x</code>, then <code>guess = w2 × h</code>. We take x = 2, w1 = 3, w2 = 0.5, and the right answer is 1.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>forward\n  h     = 3 × 2       = 6\n  guess = 0.5 × 6     = 3\n  loss  = (3 - 1)²    = 4\n\nback, from the end to the start\n  slope for guess = 2 × (3 - 1)          = 4\n  slope for w2    = 4 × h    = 4 × 6     = 24\n  slope for h     = 4 × w2   = 4 × 0.5   = 2\n  slope for w1    = 2 × x    = 2 × 2     = 4</pre></div></div>"
},
{
"h": "<p>Look at the last line. For w1, we used the slope for h, which was already calculated. This is the whole trick: <strong>each layer uses the work of the layer after it</strong>, so nothing is calculated two times.</p><p>Check it with the slow way:</p><p><strong>Example 1: check two gradients</strong></p>"
},
{
"c": "def loss(w1, w2):\n    return (w2 * (w1 * 2) - 1) ** 2\n\nh = 0.00001\nprint(\"w1:\", round((loss(3 + h, 0.5) - loss(3, 0.5)) / h, 2))\nprint(\"w2:\", round((loss(3, 0.5 + h) - loss(3, 0.5)) / h, 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>w1: 4.0\nw2: 24.0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We move only <code>w1</code> by a very small step, and we look at how much the loss changes: 4 times the step.</li><li>For <code>w2</code>, it is 24 times.</li><li>Backpropagation must give the same two numbers. If not, your code has a mistake.</li></ul><h3>The plan</h3><ol><li><strong>Forward:</strong> compute and keep the output A of each layer.</li><li><strong>Start at the end:</strong> the gradient of the scores is <code>P - Y</code>, divided by n.</li><li><strong>For each layer, from the last to the first:</strong> compute the gradient of W and b, then send the gradient to the layer before.</li><li><strong>Update</strong> all the weights.</li></ol><h3>The three formulas</h3><p>G is the gradient of Z for one layer. A_before is the input of this layer.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>gradient of W         =  A_before.T @ G\ngradient of b         =  sum of G over the examples (axis 0)\ngradient of A_before  =  G @ W.T</pre></div></div>"
},
{
"h": "<p>Then go through the activation of the layer before: multiply by its slope. For ReLU:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>G of the layer before  =  (G @ W.T) * (Z_before &gt; 0)</pre></div></div>"
},
{
"h": "<h3>Read the formulas</h3><ul><li><strong>For W:</strong> a weight is responsible for the error if its input was big <strong>and</strong> its output was wrong. Input × error, like <code>error * x</code> in step 1.</li><li><strong>For A_before:</strong> the error goes back through the same weights, in the other direction. This is where the name comes from.</li></ul><h3>Use the shapes to check yourself</h3><p>The gradient of W always has the shape of W. If X is (n, inputs) and G is (n, neurons), there is only one way to make (inputs, neurons): <code>X.T @ G</code>.</p><p><strong>Example 2: a gradient has the shape of its weight</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\nA_before, G, W = rng.normal(size=(5, 4)), rng.normal(size=(5, 3)), rng.normal(size=(4, 3))\nprint(\"W \", W.shape, \"gradient\", (A_before.T @ G).shape)\nprint(\"b \", (3,), \"gradient\", G.sum(axis=0).shape)\nprint(\"A \", A_before.shape, \"gradient\", (G @ W.T).shape)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>W  (4, 3) gradient (4, 3)\nb  (3,) gradient (3,)\nA  (5, 4) gradient (5, 4)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>W is (4, 3), and its gradient is (4, 3) too: one number for each weight.</li><li>(4, 5) @ (5, 3) gives (4, 3).</li><li>For <code>b</code>, <code>G.sum(axis=0)</code> adds the 5 examples, so 3 numbers are left.</li></ul><h3>The most common mistakes</h3><ul><li>You update a W, and then use the <strong>new</strong> W to go back. Compute all the gradients first.</li><li>You forget the slope of the activation.</li><li>You divide by n two times, or not at all.</li></ul><h3>When do you use it?</h3><ul><li><strong>In your project</strong>, you write it by hand one time, with matrices. After this, you know what happens inside.</li><li><strong>In PyTorch</strong>, it is one line: <code>loss.backward()</code>.</li><li><strong>When a network does not learn</strong>, you think with it. The slope goes back through all the layers and is multiplied each time. If the numbers are small, almost nothing arrives at the first layers.</li></ul>"
}
],
"begin": "import numpy as np\n\nrng = np.random.default_rng(0)\nX, y, W = rng.normal(size=(6, 3)), np.array([0, 1, 1, 0, 1, 0]), rng.normal(size=(3, 2))\n\ndef forward(W):\n    Z = X @ W\n    e = np.exp(Z - Z.max(axis=1, keepdims=True))\n    return e / e.sum(axis=1, keepdims=True)\n\ndef loss(W):\n    return -np.log(forward(W)[np.arange(6), y]).mean()\n\nformula = X.T @ (forward(W) - np.eye(2)[y]) / 6          # is it right?\n\n# write your code here\n",
"solved": [
{
"h": "<p>How can you be sure that your gradients are right? Write a <strong>gradient check</strong>: compare them with small steps.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>For one weight:</strong> compute the loss with w + h and with w − h. The slope is the difference divided by 2h.</li><li><strong>It is slow:</strong> two forward passes for each weight. So we use it only for a test, on a tiny network.</li><li><strong>Here:</strong> one layer with softmax. The gradient by the formula is <code>X.T @ (P - Y) / n</code>.</li><li><strong>Compare:</strong> the difference should be almost 0, around 1e-9.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# 6 examples, their answers, and the weights\nX, y, W = rng.normal(size=(6, 3)), np.array([0, 1, 1, 0, 1, 0]), rng.normal(size=(3, 2))\n\n# the way forward: inputs into probabilities\ndef forward(W):\n    # the scores\n    Z = X @ W\n    # e to the power of each score, row by row\n    e = np.exp(Z - Z.max(axis=1, keepdims=True))\n    # divide each row by its sum\n    return e / e.sum(axis=1, keepdims=True)\n\n# one number that says how wrong we are\ndef loss(W):\n    # −log of the probability of the right answer, then the mean\n    return -np.log(forward(W)[np.arange(6), y]).mean()\n\n# the gradient with our formula\nformula = X.T @ (forward(W) - np.eye(2)[y]) / 6\n# the gradient with small steps goes here\nsmall_steps, h = np.zeros_like(W), 1e-5\n# take each weight, one by one\nfor i in np.ndindex(W.shape):\n    # two copies of the weights\n    up, down = W.copy(), W.copy()\n    # in one, this weight is a little bigger\n    up[i] += h\n    # in the other, a little smaller\n    down[i] -= h\n    # how the loss changes is the slope\n    small_steps[i] = (loss(up) - loss(down)) / (2 * h)\n# look at our gradient\nprint(formula.round(5))\n# almost 0 means that the formula is right\nprint(\"biggest difference:\", np.abs(formula - small_steps).max())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[[-0.28068  0.28068]\n [-0.01396  0.01396]\n [-0.24321  0.24321]]\nbiggest difference: 1.3380185848177462e-11</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef softmax(Z):\n    e = np.exp(Z - Z.max(axis=1, keepdims=True))\n    return e / e.sum(axis=1, keepdims=True)\n\ndef gradients(X, y, W1, b1, W2, b2):\n    n = len(X)\n    # 1. forward: Z1, A1, Z2, P\n    # 2. G2 = (P - Y) / n, then dW2 and db2\n    # 3. go back to layer 1: G1, then dW1 and db1\n    pass\n\n\nrng = np.random.default_rng(0)\nX, y = rng.normal(size=(5, 4)), np.array([0, 1, 0, 1, 1])\nprint(gradients(X, y, rng.normal(size=(4, 3)), np.zeros(3), rng.normal(size=(3, 2)), np.zeros(2)))\n",
"tests": "import numpy as np\nrng = np.random.default_rng(3)\nX, y = rng.normal(size=(7, 4)), np.array([0, 1, 2, 1, 1, 0, 2])\nT = [rng.normal(size=(4, 5)), rng.normal(size=5), rng.normal(size=(5, 3)), rng.normal(size=3)]\ndef loss():\n    Z = np.maximum(0, X @ T[0] + T[1]) @ T[2] + T[3]\n    Z = Z - Z.max(1, keepdims=True)\n    return -(Z - np.log(np.exp(Z).sum(1, keepdims=True)))[np.arange(7), y].mean()\nkeep = [t.copy() for t in T]\nr = gradients(X, y, *T)\nassert r is not None, \"gradients returns nothing yet.\"\nassert len(r) == 4, \"Return four arrays: dW1, db1, dW2, db2.\"\nassert all(np.array_equal(a, b) for a, b in zip(T, keep)), \"Your function changed the weights. Only compute the gradients.\"\nfor k in (3, 2, 1, 0):\n    name = [\"dW1\", \"db1\", \"dW2\", \"db2\"][k]\n    assert np.shape(r[k]) == T[k].shape, f\"{name} should have the shape {T[k].shape}, but it has {np.shape(r[k])}.\"\n    want = np.zeros_like(T[k])\n    for i in np.ndindex(want.shape):\n        o = T[k][i]; T[k][i] = o + 1e-6; a = loss(); T[k][i] = o - 1e-6; b = loss(); T[k][i] = o\n        want[i] = (a - b) / 2e-6\n    if np.allclose(r[k], want * 7, atol=1e-4): raise AssertionError(f\"{name} is {len(X)} times too big: divide by the number of examples.\")\n    tip = {\"db2\": \"Is G2 = (P - Y) / n?\", \"dW2\": \"It is A1.T @ G2.\", \"db1\": \"Go back with G2 @ W2.T, then multiply by the slope of the ReLU.\", \"dW1\": \"It is X.T @ G1.\"}[name]\n    assert np.allclose(r[k], want, atol=1e-5), f\"{name} is not the real slope of the loss. {tip}\"\n",
"practice": [
{
"h": "<p>A network has one hidden layer: <code>Z1 = X @ W1 + b1</code>, <code>A1 = relu(Z1)</code>, <code>Z2 = A1 @ W2 + b2</code>, <code>P = softmax(Z2)</code>. The loss is the mean cross-entropy.</p><p>Write <code>gradients(X, y, W1, b1, W2, b2)</code>. It returns <code>(dW1, db1, dW2, db2)</code>. y contains the class numbers.</p>"
}
],
"hints": [
"For <code>P - Y</code>: <code>G2 = P.copy()</code>, then <code>G2[np.arange(n), y] -= 1</code>, then divide by n.",
"<code>dW2 = A1.T @ G2</code> and <code>db2 = G2.sum(axis=0)</code>.",
"<code>G1 = (G2 @ W2.T) * (Z1 &gt; 0)</code>, then the same two formulas with X."
],
"quiz": [
{
"q": "Where does backpropagation start?",
"right": "at the last layer",
"wrong": [
"at the first layer",
"at all the layers at once"
],
"see": 2,
"why": "It starts with <code>P - Y</code>, and goes back to the first layer."
},
{
"q": "What is the gradient of W?",
"right": "<code>A_before.T @ G</code>",
"wrong": [
"<code>G @ W.T</code>",
"the sum of G"
],
"see": 3,
"why": "The input of the layer times its error."
},
{
"q": "W has the shape (4, 3). What is the shape of its gradient?",
"right": "(4, 3)",
"wrong": [
"(3, 4)",
"(1, 3)"
],
"see": 5,
"why": "Always the same shape as W. Use this to check yourself."
},
{
"q": "When do you update the weights?",
"right": "after all the gradients are computed",
"wrong": [
"after each layer, during the way back",
"before the forward pass"
],
"see": 6,
"why": "Else you go back through the new W, and this is wrong."
}
],
"summary": [
{
"h": "<p>Backpropagation is the chain rule from the last layer to the first one. In one pass, it gives the gradient of every weight.</p><h3>What to remember</h3><ul><li>Start with <code>P - Y</code> at the end.</li><li>Gradient of W = (input of the layer).T @ (error of the layer), divided by the number of examples.</li><li>To go to the layer before: multiply by W.T, then by the slope of the activation.</li><li>A gradient always has the same shape as its weight. Change the weights only when all the gradients are ready.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Batch size": {
"level": 2,
"overview": [
{
"h": "<p>The <strong>batch size</strong> is the number of examples that you use for one update of the weights. You met the idea in dslr. For a neural network, it is one of the first numbers that you choose.</p><p>A usual choice: 16, 32, 64 or 128.</p>"
}
],
"course": [
{
"h": "<h3>The words</h3><ul><li><strong>Batch:</strong> a small group of examples.</li><li><strong>Step</strong> (or iteration): one update, with one batch.</li><li><strong>Epoch:</strong> one time through all the training data.</li></ul><p>With 455 examples and batches of 32, one epoch has 15 steps: 14 full batches, and one with the 7 examples that are left.</p><h3>Small or big?</h3><div class=\"scroll\"><table><tr><th></th><th>Small batch</th><th>Big batch</th></tr><tr><td>Steps per epoch</td><td>many</td><td>few</td></tr><tr><td>Direction</td><td>noisy</td><td>precise</td></tr><tr><td>Memory</td><td>little</td><td>a lot</td></tr><tr><td>Speed on a GPU</td><td>slow</td><td>fast</td></tr></table></div><p>A little noise is not bad. It can help the network to leave a bad place.</p><h3>How much noise?</h3><p>The noise of the gradient goes down with the <strong>square root</strong> of the batch size. With 4 times more examples, you have only 2 times less noise, for 4 times more work:</p><p><strong>Example: bigger groups, less noise</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\ngradient_of_each_example = rng.normal(1.0, 4.0, 10000)\nfor size in (1, 4, 16, 64, 256):\n    means = [rng.choice(gradient_of_each_example, size).mean() for _ in range(2000)]\n    print(f\"batch {size:3}: noise {np.std(means):.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>batch   1: noise 3.99\nbatch   4: noise 2.02\nbatch  16: noise 1.01\nbatch  64: noise 0.50\nbatch 256: noise 0.26</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We take a group of examples 2000 times, and we look at how much the averages are different.</li><li>With 1 example, the noise is 4. With 4 examples, it is 2. With 16, it is 1.</li><li>So 4 times more examples cut the noise only in half.</li></ul><h3>Batch size and learning rate</h3><p>If you make the batch bigger, there are fewer steps, and each one is more precise. So you can often use a bigger learning rate too. If you change one, test the other again.</p><h3>Shuffle at each epoch</h3><p>Shuffle the examples before each epoch. If not, the network sees the same groups in the same order again and again.</p>"
}
],
"begin": "import math\n\nexamples, wanted_steps = 455, 3000\n\n# write your code here\n",
"solved": [
{
"h": "<p>You have 455 examples. You want about 3000 steps in total with batches of 32. How many epochs do you need? What if the batch size becomes 64?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Steps in one epoch:</strong> 455 / 32 = 14.2, rounded <strong>up</strong>: 15.</li><li><strong>Epochs:</strong> 3000 / 15 = 200.</li><li><strong>With 64:</strong> 455 / 64 = 7.1, so 8 steps. 3000 / 8 = 375 epochs.</li><li><strong>Lesson:</strong> the same number of epochs does not mean the same amount of training.</li></ol>"
}
],
"solution": [
{
"c": "# the maths functions of Python\nimport math\n\n# the two batch sizes\nfor size in (32, 64):\n    # round up, because the last batch can be small\n    steps = math.ceil(455 / size)\n    # 3000 steps divided by the steps of one epoch\n    print(f\"batch {size}: {steps} steps per epoch, {3000 / steps:.0f} epochs\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>batch 32: 15 steps per epoch, 200 epochs\nbatch 64: 8 steps per epoch, 375 epochs</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef batches(X, y, size, rng, drop_last=False):\n    pass\n\n\nrng = np.random.default_rng(0)\nX, y = np.arange(20).reshape(10, 2), np.arange(10)\nfor X_batch, y_batch in batches(X, y, 4, rng) or []:\n    print(X_batch.shape, y_batch)\n",
"tests": "import numpy as np\nX, y = np.arange(20).reshape(10, 2), np.arange(10)\nrng = np.random.default_rng(0)\ng = batches(X, y, 4, rng)\nassert g is not None, \"batches returns nothing yet. Use yield in a loop.\"\nb = list(g)\nassert [len(q) for _, q in b] == [4, 4, 2], f\"10 examples with batches of 4 give 4, 4 and 2. You have {[len(q) for _, q in b]}.\"\nassert all(np.shape(p) == (len(q), 2) for p, q in b), \"Each batch is a pair: some rows of X, and the same rows of y.\"\nassert all(np.array_equal(p[:, 0], q * 2) for p, q in b), \"X and y do not match any more. Use the same positions for both.\"\none = np.concatenate([q for _, q in b]).tolist()\nassert sorted(one) == list(range(10)), \"Every example must appear exactly one time in an epoch.\"\nassert one != list(range(10)), \"Shuffle the examples.\"\ntwo = np.concatenate([q for _, q in batches(X, y, 4, rng)]).tolist()\nassert one != two, \"The second epoch has the same order as the first one. Use the rng that you receive, do not create a new one.\"\nassert np.array_equal(y, np.arange(10)), \"Do not shuffle the original y. Make a list of positions.\"\nassert [len(q) for _, q in batches(X, y, 4, rng, drop_last=True)] == [4, 4], \"With drop_last=True, remove the last batch if it is not full.\"\nassert [len(q) for _, q in batches(X, y, 5, rng, drop_last=True)] == [5, 5], \"With batches of 5, the last batch is full: keep it.\"\n",
"practice": [
{
"h": "<p>Write the generator <code>batches(X, y, size, rng, drop_last=False)</code>. A generator uses <code>yield</code> to give one batch at a time: <code>(X_batch, y_batch)</code>.</p><ul><li>shuffle X and y in the same way, with <code>rng.permutation</code></li><li>the last batch can be smaller. If <code>drop_last</code> is <code>True</code>, do not give a last batch that is not full.</li><li>every call gives a new order, because <code>rng</code> continues</li></ul>"
}
],
"hints": [
"<code>order = rng.permutation(len(X))</code>.",
"<code>for start in range(0, len(X), size)</code>, then <code>part = order[start:start + size]</code>.",
"If <code>drop_last</code> is true and <code>len(part) &lt; size</code>, use <code>return</code>."
],
"quiz": [
{
"q": "You have 100 examples and batches of 25. How many steps has one epoch?",
"right": "4",
"wrong": [
"25",
"1"
],
"see": 0,
"why": "One step is one update, with one batch."
},
{
"q": "What is true for a small batch?",
"right": "the direction is noisy, but there are many steps",
"wrong": [
"it needs a lot of memory",
"the direction is very precise"
],
"see": 1,
"why": "A little noise can help the network to leave a bad place."
},
{
"q": "You make the batch much bigger. What should you test again?",
"right": "the learning rate",
"wrong": [
"the names of the classes",
"the validation split"
],
"see": 3,
"why": "There are fewer steps, and each one is more precise."
}
],
"summary": [
{
"h": "<p>The batch size is the number of examples for one update of the weights.</p><h3>What to remember</h3><ul><li>Steps in one epoch = examples / batch size.</li><li>Small: many steps with noise. Big: few steps, more precise, and more memory.</li><li>Start with 32 or 64. If you change it a lot, test the learning rate again.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Vanishing and exploding gradients": {
"level": 2,
"overview": [
{
"h": "<p>In backpropagation, the gradient is multiplied at each layer. Multiply many numbers smaller than 1: the result <strong>vanishes</strong>. Multiply many numbers bigger than 1: it <strong>explodes</strong>.</p><p>In the first case, the first layers do not learn. In the second one, you see <code>nan</code>.</p>"
}
],
"course": [
{
"h": "<h3>The numbers</h3><p>0.25 is the biggest slope of a sigmoid. After 10 layers: 0.25¹⁰ is about 0.000001. The first layer receives almost nothing.</p><p><strong>Example: what arrives at the first layer</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\n\ndef first_gradient(kind, size, layers=10, n=64):\n    A, kept = rng.normal(size=(32, n)), []\n    for _ in range(layers):\n        W = rng.normal(0, size, (n, n))\n        Z = A @ W\n        A = 1 / (1 + np.exp(-Z)) if kind == \"sigmoid\" else np.maximum(0, Z)\n        slope = A * (1 - A) if kind == \"sigmoid\" else (Z > 0)\n        kept.append((W, slope))\n    G = np.ones_like(A)\n    for W, slope in reversed(kept):\n        G = (G * slope) @ W.T\n    return np.abs(G).mean()\n\nprint(\"sigmoid, Xavier:    \", first_gradient(\"sigmoid\", np.sqrt(1 / 64)))\nprint(\"relu, He:           \", first_gradient(\"relu\", np.sqrt(2 / 64)))\nprint(\"relu, too big:      \", first_gradient(\"relu\", 1.0))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>sigmoid, Xavier:     6.230067418682774e-07\nrelu, He:            1.6937246752182413\nrelu, too big:       53922462.30666116</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The first loop goes forward and keeps the weights and the slope of each layer. The second one goes back from the end, with <code>reversed</code>.</li><li>With the sigmoid, the first layer gets 0.0000006: it learns almost nothing.</li><li>With ReLU and the He method, it gets 1.69: a normal size.</li><li>With weights that are too big, it gets 54 million: it explodes.</li></ul><p>The last layer always starts with a gradient of 1. Look at what arrives at the first layer.</p><h3>How to see it</h3><ul><li><strong>Vanishing:</strong> the loss goes down very slowly or not at all, and the gradients of the first layers are thousands of times smaller than those of the last ones.</li><li><strong>Exploding:</strong> the loss jumps, then becomes <code>inf</code> or <code>nan</code>.</li></ul><h3>What to do</h3><div class=\"scroll\"><table><tr><th>Problem</th><th>Solutions</th></tr><tr><td>Vanishing</td><td>ReLU in place of sigmoid, He initialization, fewer layers. Later: batch normalization and residual connections.</td></tr><tr><td>Exploding</td><td>smaller learning rate, good initialization, standardized features, <strong>gradient clipping</strong></td></tr></table></div><h3>Gradient clipping</h3><p>Measure the size (the <strong>norm</strong>) of all the gradients together: the square root of the sum of all the squares. If it is bigger than a limit, make all of them smaller by the same factor. The direction stays the same, only the step is shorter.</p>"
}
],
"begin": "import numpy as np\n\ng = np.array([6.0, 8.0])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Clip the gradient [6, 8] to a maximum norm of 5.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The norm:</strong> sqrt(36 + 64) = 10.</li><li><strong>10 is more than 5,</strong> so multiply by 5 / 10 = 0.5.</li><li><strong>Result:</strong> [3, 4]. Its norm is 5, and the direction is the same.</li><li><strong>Compare:</strong> if you cut each number at 5, you get [5, 5]. This is another direction.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the gradient\ng = np.array([6.0, 8.0])\n# its norm (its length): the root of 36 + 64\nnorm = np.sqrt((g ** 2).sum())\n# print it: 10\nprint(\"norm:\", norm)\n# too long, so multiply by 5 / 10. A short gradient stays the same\nprint(\"clipped:\", g * min(1, 5 / norm))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>norm: 10.0\nclipped: [3. 4.]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef clip(grads, max_norm):\n    pass\n\ndef diagnose(grads):\n    pass\n\n\nprint(clip([np.array([6.0]), np.array([[8.0]])], 5))\n",
"tests": "import numpy as np\nG = [np.array([6., 0.]), np.array([[8.]])]\nr = clip(G, 5)\nassert r is not None, \"clip returns nothing yet.\"\nassert len(r) == 2 and np.shape(r[0]) == (2,) and np.shape(r[1]) == (1, 1), \"Return a list with the same shapes.\"\nassert not np.allclose(r[0], [5, 0]), \"Use one norm for all the arrays together, not one norm for each array.\"\nassert np.allclose(r[0], [3, 0]) and np.allclose(r[1], [[4]]), f\"The norm is 10 and the limit is 5, so I expected [3, 0] and [[4]], but I got {r[0]} and {r[1]}.\"\nassert G[0][0] == 6, \"Do not change the arrays that you receive.\"\nassert np.allclose(clip(G, 50)[0], [6, 0]), \"The norm is 10 and the limit is 50: nothing should change.\"\nassert np.allclose(clip([np.zeros(3)], 1)[0], 0), \"If all the gradients are 0, return 0, not nan.\"\no = np.ones((3, 3))\nassert diagnose([o, o * 2]) == \"fine\", \"Gradients of about 1 and 2 are fine.\"\nassert diagnose([o * 1e-7, o * .01, o]) == \"vanishing\", \"The first layer is 10 million times smaller than the last one: vanishing.\"\nassert diagnose([-o * .5, o]) == \"fine\", \"Use the absolute values: a negative gradient is not a small one.\"\nassert diagnose([o, o * 5000]) == \"exploding\", \"A layer with a mean of 5000 is exploding.\"\nassert diagnose([o, np.array([1., np.nan])]) == \"exploding\", \"nan means exploding. Test it first, because nan > 1000 is False.\"\nassert diagnose([o * 1e-7, np.array([np.inf])]) == \"exploding\", \"Check exploding before vanishing.\"\n",
"practice": [
{
"h": "<p><code>grads</code> is a list of arrays: the gradient of each layer, from the first layer to the last one.</p><ol><li><code>clip(grads, max_norm)</code> returns a new list. Use <strong>one</strong> norm for all the arrays together. If it is not bigger than <code>max_norm</code>, nothing changes.</li><li><code>diagnose(grads)</code> returns a text. Check in this order:</li></ol><ul><li><code>&quot;exploding&quot;</code> if a value is <code>nan</code> or <code>inf</code>, or if the mean of the absolute values of one layer is more than 1000</li><li><code>&quot;vanishing&quot;</code> if the mean of the absolute values of the <strong>first</strong> layer is more than 1000 times smaller than the one of the last layer</li><li><code>&quot;fine&quot;</code> in the other cases</li></ul>"
}
],
"hints": [
"The norm: <code>np.sqrt(sum((g ** 2).sum() for g in grads))</code>.",
"The factor is <code>min(1, max_norm / norm)</code>. Be careful if the norm is 0.",
"<code>np.isfinite(g).all()</code> is <code>False</code> if there is a <code>nan</code> or an <code>inf</code>."
],
"quiz": [
{
"q": "Why does the gradient vanish in a deep network with sigmoids?",
"right": "many slopes smaller than 1 are multiplied",
"wrong": [
"the sigmoid is always 0",
"the weights are deleted"
],
"see": 0,
"why": "The biggest slope of a sigmoid is 0.25."
},
{
"q": "The loss jumps, and then it is <code>nan</code>. What is it?",
"right": "exploding gradients",
"wrong": [
"vanishing gradients",
"a dead ReLU"
],
"see": 1,
"why": "When they vanish, the loss goes down very slowly or not at all."
},
{
"q": "What does gradient clipping do?",
"right": "it makes a big gradient shorter, in the same direction",
"wrong": [
"it removes the small gradients",
"it changes the direction"
],
"see": 3,
"why": "All the gradients are divided by the same factor."
}
],
"summary": [
{
"h": "<p>The gradient is multiplied at each layer. After many layers it can become almost 0, or gigantic.</p><h3>What to remember</h3><ul><li>Vanishing: the first layers do not learn. Use ReLU, a good initialization or residual connections.</li><li>Exploding: the loss jumps and becomes <code>nan</code>. Use a smaller learning rate or gradient clipping.</li><li>Clipping makes the gradient shorter, but keeps its direction.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Momentum": {
"level": 1,
"overview": [
{
"h": "<p>Imagine a heavy ball that rolls down a valley. It does not stop and turn at each small stone: it keeps its speed.</p><p><strong>Momentum</strong> gives this speed to gradient descent. It remembers the previous steps, so it is faster and it zigzags less.</p>"
}
],
"course": [
{
"h": "<h3>The problem</h3><p>In a long and narrow valley, the gradient points mostly to the walls. Gradient descent jumps from one wall to the other, and goes very slowly along the valley.</p><h3>The formula</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>v = beta * v + gradient\nw = w - rate * v</pre></div></div>"
},
{
"h": "<ul><li><strong>v</strong> is the speed. It starts at 0, with one value for each weight.</li><li><strong>beta</strong> says how much speed we keep. The usual value is 0.9.</li></ul><p>If the gradient always points in the same direction, the speed becomes up to 1 / (1 − 0.9) = 10 times bigger than the gradient. If it changes sign at each step, the pieces cancel each other.</p><h3>Compare</h3><p><strong>Example: with and without momentum</strong></p>"
},
{
"c": "import numpy as np\n\ndef slope(w):\n    return np.array([1.0, 50.0]) * w\n\nfor beta in (0, 0.9):\n    w, v = np.array([10.0, 1.0]), np.zeros(2)\n    for step in range(100):\n        v = beta * v + slope(w)\n        w = w - 0.01 * v\n    print(f\"beta {beta}: distance to the minimum = {np.sqrt((w ** 2).sum()):.4f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>beta 0: distance to the minimum = 3.6603\nbeta 0.9: distance to the minimum = 0.0265</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>beta</code> says how much of the last speed we keep. 0 means nothing.</li><li>Without momentum, after 100 steps we are still at 3.66 from the minimum.</li><li>With 0.9, we are at 0.03. The speed helps in the flat direction.</li></ul><h3>Two versions</h3><p>Some books write <code>v = beta * v + (1 - beta) * gradient</code>. Then v is an average, and you need a bigger learning rate. PyTorch uses the first version, and we too.</p><h3>Be careful</h3><p>With momentum the steps are longer. If the loss explodes, use a smaller learning rate. The ball can also go past the minimum, and come back.</p>"
}
],
"begin": "gradient, beta = 1, 0.9\n\n# write your code here\n",
"solved": [
{
"h": "<p>The gradient is always 1, and beta is 0.9. What is the speed after 1, 2, 3 and 50 steps?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Step 1:</strong> v = 0.9 × 0 + 1 = 1.</li><li><strong>Step 2:</strong> v = 0.9 × 1 + 1 = 1.9.</li><li><strong>Step 3:</strong> v = 0.9 × 1.9 + 1 = 2.71.</li><li><strong>The limit:</strong> v stops growing when v = 0.9v + 1, so v = 10.</li></ol>"
}
],
"solution": [
{
"c": "# the speed starts at 0\nv = 0\n# steps 1 to 50\nfor step in range(1, 51):\n    # keep 90% of the speed, and add the gradient\n    v = 0.9 * v + 1\n    # only these four steps\n    if step in (1, 2, 3, 50):\n        # the speed goes to 10, not to infinity\n        print(step, round(v, 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>1 1.0\n2 1.9\n3 2.71\n50 9.948</pre></div></div>"
}
],
"starter": "import numpy as np\n\nclass Momentum:\n    def __init__(self, rate, beta=0.9):\n        pass\n\n    def step(self, params, grads):\n        pass\n\n\nw = np.array([1.0, 2.0])\noptimizer = Momentum(0.1)\nfor _ in range(3):\n    optimizer.step([w], [np.array([1.0, 1.0])])\n    print(w)\n",
"tests": "import numpy as np\na, b = np.array([1., 2.]), np.array([[3.]])\no = Momentum(.1, .9)\no.step([a, b], [np.array([1., -1.]), np.array([[2.]])])\nassert not np.array_equal(a, [1, 2]), \"The parameters did not change. Update them in place: p -= ...\"\nassert np.allclose(a, [.9, 2.1]) and np.allclose(b, [[2.8]]), f\"The first step should give [0.9, 2.1] and [[2.8]], but it gives {a} and {b}.\"\no.step([a, b], [np.array([1., -1.]), np.array([[2.]])])\nassert np.allclose(a, [.71, 2.29]), f\"After the second step I expected [0.71, 2.29], but I got {a}. The speed is now 0.9 * 1 + 1 = 1.9.\"\nassert np.allclose(b, [[2.42]]), \"The second array is wrong. Keep one speed for each array, not one for all.\"\ng = np.array([1.])\nw = np.array([0.]); o = Momentum(1., .5)\no.step([w], [g]); o.step([w], [g])\nassert g[0] == 1, \"Your class changed the gradient. Copy it before you use it as the speed.\"\nassert np.allclose(w, [-2.5]), \"Use the beta of the constructor. With beta = 0.5 and rate = 1, two steps from 0 give -2.5.\"\nx = np.array([0.]); p2 = Momentum(1., .5)\np2.step([x], [np.array([1.])])\nassert np.allclose(x, [-1]), \"A new optimizer must start with a speed of 0. Keep the speeds in self.\"\n",
"practice": [
{
"h": "<p>Write the class <code>Momentum</code>. You will use this same form for the next optimizers.</p><ul><li><code>Momentum(rate, beta=0.9)</code></li><li><code>step(params, grads)</code> receives two lists of arrays of the same length. It updates each array of <code>params</code> <strong>in place</strong> (the same array, with new values).</li><li>the object keeps one speed for each array, from one call to the next</li></ul>"
}
],
"hints": [
"Start with <code>self.speeds = None</code>. At the first step: <code>self.speeds = [np.zeros_like(p) for p in params]</code>.",
"<code>for i, (p, g) in enumerate(zip(params, grads))</code>.",
"<code>p -= self.rate * self.speeds[i]</code> changes the same array. <code>p = p - ...</code> makes a new one, and the network does not see it."
],
"quiz": [
{
"q": "What is the problem in a long and narrow valley?",
"right": "the steps jump from one wall to the other",
"wrong": [
"there is no gradient",
"the valley has no bottom"
],
"see": 0,
"why": "So the way along the valley is very slow."
},
{
"q": "What does beta = 0.9 mean?",
"right": "we keep 90% of the speed at each step",
"wrong": [
"the learning rate is 0.9",
"90% of the weights change"
],
"see": 1,
"why": "Steps in the same direction add up, and zigzags cancel."
},
{
"q": "You add momentum, and the loss explodes. What do you try?",
"right": "a smaller learning rate",
"wrong": [
"a bigger learning rate",
"a beta of 1"
],
"see": 4,
"why": "With momentum, the steps are longer."
}
],
"summary": [
{
"h": "<p>Momentum gives a speed to gradient descent, like a heavy ball. It remembers the steps before.</p><h3>What to remember</h3><ul><li><code>v = beta * v + gradient</code>, then <code>w = w - rate * v</code>. Usual beta: 0.9.</li><li>Steps in the same direction add up, and zigzags cancel.</li><li>The steps are longer, so you often need a smaller learning rate.</li></ul>"
}
]
},
"multilayer-perceptron::Training::RMSprop": {
"level": 1,
"overview": [
{
"h": "<p>One learning rate for all the weights is not always good. Some weights have huge gradients, and others have tiny ones.</p><p><strong>RMSprop</strong> gives each weight its own step size: smaller where the gradients are big, bigger where they are small.</p>"
}
],
"course": [
{
"h": "<h3>The formula</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>s = beta * s + (1 - beta) * gradient²\nw = w - rate * gradient / (sqrt(s) + eps)</pre></div></div>"
},
{
"h": "<ul><li><strong>s</strong> is an average of the squares of the last gradients. It tells how big they usually are.</li><li><strong>beta</strong> is often 0.9 or 0.99.</li><li><strong>eps</strong> is a very small number, like 1e-8, so we never divide by 0.</li></ul><p>The name: <strong>R</strong>oot (sqrt) of the <strong>M</strong>ean of the <strong>S</strong>quares.</p><h3>What the division does</h3><p>Divide a gradient by its own usual size: the result is about 1 or −1. So each step is about as big as the learning rate, for every weight.</p><p><strong>Example: the same step for every weight</strong></p>"
},
{
"c": "import numpy as np\n\ngradient = np.array([1000.0, 0.001])\ns = np.zeros(2)\nfor _ in range(50):\n    s = 0.9 * s + 0.1 * gradient ** 2\nprint(\"normal step: \", 0.01 * gradient)\nprint(\"RMSprop step:\", 0.01 * gradient / (np.sqrt(s) + 1e-8))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>normal step:  [1.e+01 1.e-05]\nRMSprop step: [0.01002587 0.01002577]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The first gradient is a million times bigger than the second one.</li><li>Normal steps: 10 and 0.00001. One is too big, and the other does nothing.</li><li>RMSprop divides each one by its own usual size, so the two steps are about 0.01.</li></ul><h3>Why a moving average?</h3><p>If you add all the squares since the start, s grows forever and the steps become 0. An older method, Adagrad, has this problem. With an average, RMSprop forgets the old gradients.</p><h3>Momentum and RMSprop are different</h3><p>Momentum changes the <strong>direction</strong> (it remembers the gradients). RMSprop changes the <strong>size</strong> of each step (it remembers the squares). The next lesson puts them together.</p>"
}
],
"begin": "gradient, beta, rate = 4.0, 0.9, 0.1\ns = 0.0\n\n# write your code here\n",
"solved": [
{
"h": "<p>The gradient is 4, s starts at 0, beta is 0.9 and the rate is 0.1. How big is the first step? Why is it a surprise?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>s</strong> = 0.9 × 0 + 0.1 × 16 = 1.6.</li><li><strong>sqrt(1.6)</strong> is about 1.265.</li><li><strong>The step:</strong> 0.1 × 4 / 1.265 = 0.316. It is 3 times bigger than the rate.</li><li><strong>Why:</strong> s starts at 0, so at the beginning it is too small. Adam corrects this.</li></ol>"
}
],
"solution": [
{
"c": "# the memory starts at 0\ns, gradient = 0.0, 4.0\n# steps 1 to 30\nfor step in range(1, 31):\n    # keep 90% of the memory, and add 10% of the squared gradient\n    s = 0.9 * s + 0.1 * gradient ** 2\n    # only these four steps\n    if step in (1, 2, 10, 30):\n        # rate × gradient / root of s: the first step is about 3 times too big\n        print(f\"step {step}: s = {s:.2f}, size of the step = {0.1 * gradient / s ** 0.5:.3f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>step 1: s = 1.60, size of the step = 0.316\nstep 2: s = 3.04, size of the step = 0.229\nstep 10: s = 10.42, size of the step = 0.124\nstep 30: s = 15.32, size of the step = 0.102</pre></div></div>"
}
],
"starter": "import numpy as np\n\nclass RMSprop:\n    def __init__(self, rate, beta=0.9, eps=1e-8):\n        pass\n\n    def step(self, params, grads):\n        pass\n\n\nw = np.array([1.0, 1.0])\noptimizer = RMSprop(0.01)\nfor _ in range(3):\n    optimizer.step([w], [np.array([1000.0, 0.001])])\n    print(w)\n",
"tests": "import numpy as np\na, b = np.array([1., 1.]), np.array([[5.]])\nsa, sb, wa, wb = np.zeros(2), np.zeros((1, 1)), a.copy(), b.copy()\no = RMSprop(.01, .9)\nfor k, (ga, gb) in enumerate([([4., -.5], [[2.]]), ([1., -.5], [[-3.]]), ([0., 2.], [[1.]])]):\n    ga, gb = np.array(ga), np.array(gb)\n    sa = .9 * sa + .1 * ga ** 2; wa = wa - .01 * ga / (np.sqrt(sa) + 1e-8)\n    sb = .9 * sb + .1 * gb ** 2; wb = wb - .01 * gb / (np.sqrt(sb) + 1e-8)\n    o.step([a, b], [ga, gb])\n    assert not (k == 0 and np.array_equal(a, [1, 1])), \"The parameters did not change. Update them in place: p -= ...\"\n    assert np.allclose(a, wa), f\"After step {k + 1} I expected {wa.round(5)}, but I got {a.round(5)}.\"\n    assert np.allclose(b, wb), \"The second array is wrong. Keep one s for each array.\"\nw = np.array([1.])\nRMSprop(.1).step([w], [np.array([0.])])\nassert np.isfinite(w).all(), \"With a gradient of 0 you get nan. Add eps after the square root.\"\n",
"practice": [
{
"h": "<p>Write the class <code>RMSprop</code>, with the same form as <code>Momentum</code>:</p><ul><li><code>RMSprop(rate, beta=0.9, eps=1e-8)</code></li><li><code>step(params, grads)</code> updates each array in place, and keeps one <code>s</code> for each array</li></ul>"
}
],
"hints": [
"It is the class <code>Momentum</code> with two different lines.",
"<code>self.s[i] = self.beta * self.s[i] + (1 - self.beta) * g ** 2</code>",
"<code>p -= self.rate * g / (np.sqrt(self.s[i]) + self.eps)</code>"
],
"quiz": [
{
"q": "How big is a step with RMSprop, for every weight?",
"right": "about the learning rate",
"wrong": [
"about the gradient",
"always 1"
],
"see": 1,
"why": "The gradient is divided by its own usual size."
},
{
"q": "Why is there an <code>eps</code> in the formula?",
"right": "to never divide by 0",
"wrong": [
"to make the steps bigger",
"to count the steps"
],
"see": 0,
"why": "It is a very small number, like 1e-8."
},
{
"q": "What does RMSprop remember?",
"right": "the squares of the gradients",
"wrong": [
"the old weights",
"the direction of the last steps"
],
"see": 3,
"why": "Momentum is the one that remembers the direction."
}
],
"summary": [
{
"h": "<p>RMSprop gives each weight its own step size. It divides the gradient by its usual size.</p><h3>What to remember</h3><ul><li>It remembers the average of the <strong>squares</strong> of the gradients.</li><li>Big gradients get smaller steps, and tiny gradients get bigger steps.</li><li><code>eps</code> is a very small number that stops a division by 0.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Adam": {
"level": 2,
"overview": [
{
"h": "<p><strong>Adam</strong> = Momentum + RMSprop + one correction for the first steps.</p><p>It works well on most problems with almost no tuning. It is a good first choice for your projects, with a learning rate of 0.001.</p>"
}
],
"course": [
{
"h": "<h3>The formula</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>t = t + 1\nm = b1 * m + (1 - b1) * gradient          (the direction, like Momentum)\nv = b2 * v + (1 - b2) * gradient²         (the size, like RMSprop)\nm_ok = m / (1 - b1^t)\nv_ok = v / (1 - b2^t)\nw = w - rate * m_ok / (sqrt(v_ok) + eps)</pre></div></div>"
},
{
"h": "<p>The usual values: b1 = 0.9, b2 = 0.999, eps = 1e-8. You almost never change them.</p><h3>Why the correction?</h3><p>m and v start at 0, so the first averages are too small. At step 1, m is only 0.1 × gradient. Divide it by 1 − 0.9 = 0.1, and you get the gradient again. After many steps, b1^t is almost 0, and the correction does nothing.</p><p><strong>Example 1: repair the first averages</strong></p>"
},
{
"c": "b1, m, gradient = 0.9, 0.0, 5.0\nfor t in range(1, 5):\n    m = b1 * m + (1 - b1) * gradient\n    print(f\"step {t}: m = {m:.3f}, corrected = {m / (1 - b1 ** t):.3f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>step 1: m = 0.500, corrected = 5.000\nstep 2: m = 0.950, corrected = 5.000\nstep 3: m = 1.355, corrected = 5.000\nstep 4: m = 1.719, corrected = 5.000</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>m</code> starts at 0, so after step 1 it is only 0.5, but the gradient is 5.</li><li>We divide by 1 - 0.9 = 0.1, and we get 5 again.</li><li>At each step, the corrected value is 5: the true gradient.</li></ul><h3>Compare the four</h3><p><strong>Example 2: four optimizers in the same valley</strong></p>"
},
{
"c": "import numpy as np\n\ndef slope(w):\n    return np.array([1.0, 50.0]) * w\n\ndef run(kind, rate):\n    w, m, v = np.array([10.0, 1.0]), np.zeros(2), np.zeros(2)\n    for t in range(1, 201):\n        g = slope(w)\n        if kind == \"SGD\": w = w - rate * g\n        if kind == \"Momentum\": m = 0.9 * m + g; w = w - rate * m\n        if kind == \"RMSprop\": v = 0.9 * v + 0.1 * g ** 2; w = w - rate * g / (np.sqrt(v) + 1e-8)\n        if kind == \"Adam\":\n            m, v = 0.9 * m + 0.1 * g, 0.999 * v + 0.001 * g ** 2\n            w = w - rate * (m / (1 - 0.9 ** t)) / (np.sqrt(v / (1 - 0.999 ** t)) + 1e-8)\n    return np.sqrt((w ** 2).sum())\n\nfor kind, rate in [(\"SGD\", 0.01), (\"Momentum\", 0.01), (\"RMSprop\", 0.1), (\"Adam\", 0.3)]:\n    print(f\"{kind:9} distance to the minimum: {run(kind, rate):.4f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>SGD       distance to the minimum: 1.3398\nMomentum  distance to the minimum: 0.0000\nRMSprop   distance to the minimum: 0.0498\nAdam      distance to the minimum: 0.0003</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each one does 200 steps from the same place. The number is the distance to the minimum.</li><li>SGD is still at 1.34, because the valley is flat in one direction.</li><li>The three others are very near 0.</li></ul><p>Do not read this as a race: each method has its own good learning rate, and this valley is only an example.</p><h3>Is Adam always the best?</h3><p>No. For some big image models, SGD with Momentum gives a better final result, but it needs more tuning. Start with Adam. Compare later if you have time.</p>"
}
],
"begin": "gradients = [1000.0, 0.001]\nrate, beta1, beta2 = 0.01, 0.9, 0.999\n\n# write your code here\n",
"solved": [
{
"h": "<p>What is the size of the very first step of Adam, for a gradient of 1000? And for 0.001?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>m corrected</strong> = 0.1 g / 0.1 = g.</li><li><strong>v corrected</strong> = 0.001 g² / 0.001 = g². The square root is |g|.</li><li><strong>The step</strong> = rate × g / |g| = the rate, with the sign of g.</li><li><strong>Conclusion:</strong> the first step is always the learning rate, for any gradient. This is why the same rate works on many problems.</li></ol>"
}
],
"solution": [
{
"c": "# a very big, a very small and a negative gradient\nfor g in (1000.0, 0.001, -7.0):\n    # the two memories after the first step\n    m, v = 0.1 * g, 0.001 * g ** 2\n    # the correction of the first steps, then rate × m / root of v\n    step = 0.01 * (m / (1 - 0.9)) / ((v / (1 - 0.999)) ** 0.5 + 1e-8)\n    # always 0.01: only the sign stays\n    print(f\"gradient {g}: step {step:.5f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>gradient 1000.0: step 0.01000\ngradient 0.001: step 0.01000\ngradient -7.0: step -0.01000</pre></div></div>"
}
],
"starter": "import numpy as np\n\nclass Adam:\n    def __init__(self, rate=0.001, b1=0.9, b2=0.999, eps=1e-8):\n        pass\n\n    def step(self, params, grads):\n        pass\n\n\nw = np.array([1.0, 1.0])\noptimizer = Adam(0.01)\nfor _ in range(3):\n    optimizer.step([w], [np.array([1000.0, 0.001])])\n    print(w)\n",
"tests": "import numpy as np\na, b = np.array([1., 1.]), np.array([[5.]])\nwant = [a.copy(), b.copy()]; M = [0, 0]; V = [0, 0]\nrng = np.random.default_rng(0)\no = Adam(.01)\nfor t in range(1, 6):\n    gs = [rng.normal(size=2), rng.normal(size=(1, 1))]\n    for i, g in enumerate(gs):\n        M[i] = .9 * M[i] + .1 * g; V[i] = .999 * V[i] + .001 * g ** 2\n        want[i] = want[i] - .01 * (M[i] / (1 - .9 ** t)) / (np.sqrt(V[i] / (1 - .999 ** t)) + 1e-8)\n    o.step([a, b], gs)\n    if t == 1:\n        assert not np.array_equal(a, [1, 1]), \"The parameters did not change. Update them in place: p -= ...\"\n        assert np.allclose(np.abs(a - 1), .01, atol=1e-5), f\"The first step should have the size of the rate, 0.01. Yours is {np.abs(a - 1).round(5)}. Did you correct m and v?\"\n        assert np.allclose(b, want[1]), \"The first array is right, but the second one is wrong. t must go up one time per call, not for each array.\"\n    assert np.allclose(a, want[0]) and np.allclose(b, want[1]), f\"Step {t} is wrong. I expected {want[0].round(5)}, but I got {a.round(5)}.\"\nx = np.array([1.])\nAdam().step([x], [np.array([2.])])\nassert np.allclose(x, [.999]), \"The default rate should be 0.001.\"\n",
"practice": [
{
"h": "<p>Write the class <code>Adam</code>, with the same form as the two others:</p><ul><li><code>Adam(rate=0.001, b1=0.9, b2=0.999, eps=1e-8)</code></li><li><code>step(params, grads)</code> updates each array in place</li><li>t goes up by 1 for each <strong>call</strong> of <code>step</code>, not for each array</li></ul>"
}
],
"hints": [
"Keep <code>self.m</code>, <code>self.v</code> (two lists of zeros) and <code>self.t = 0</code>.",
"<code>self.t += 1</code> at the start of <code>step</code>, before the loop.",
"The corrected values are only for the update. Do not save them in <code>self.m</code>, or you correct two times."
],
"quiz": [
{
"q": "What is Adam made of?",
"right": "Momentum and RMSprop, with a correction",
"wrong": [
"two learning rates",
"dropout and momentum"
],
"see": 0,
"why": "m gives the direction, and v gives the size."
},
{
"q": "Why is there a correction for the first steps?",
"right": "m and v start at 0, so they are too small",
"wrong": [
"the first batch is always bad",
"the weights are not random"
],
"see": 1,
"why": "After many steps, the correction does nothing."
},
{
"q": "Is Adam always the best?",
"right": "no, but it is a good first choice",
"wrong": [
"yes, for every model",
"no, it almost never works"
],
"see": 3,
"why": "For some big image models, SGD with momentum finishes better."
}
],
"summary": [
{
"h": "<p>Adam is momentum and RMSprop together, with a correction for the first steps.</p><h3>What to remember</h3><ul><li><code>m</code> gives the direction, and <code>v</code> gives the size of the step.</li><li>The correction is needed because m and v start at 0.</li><li>Good first choice: Adam with a learning rate of 0.001.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Learning curves": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>learning curve</strong> shows the loss (or the accuracy) after each epoch. Draw two lines: one for the training data and one for the validation data.</p><p>These two lines tell you what is wrong, and what to change next. Your project asks for them.</p>"
}
],
"course": [
{
"h": "<h3>The four typical pictures</h3><div class=\"scroll\"><table><tr><th>Training loss</th><th>Validation loss</th><th>Diagnosis</th></tr><tr><td>goes down, then flat and low</td><td>almost the same</td><td>good</td></tr><tr><td>stays high</td><td>stays high too</td><td>underfitting</td></tr><tr><td>continues to go down</td><td>goes up again</td><td>overfitting</td></tr><tr><td>jumps up and down</td><td>jumps too</td><td>learning rate too big</td></tr></table></div><p><strong>Example: find the best epoch</strong></p>"
},
{
"c": "import matplotlib.pyplot as plt\nimport numpy as np\n\nepochs = np.arange(1, 61)\ntrain = 0.65 * np.exp(-epochs / 12) + 0.03\nvalidation = 0.62 * np.exp(-epochs / 11) + 0.10 + 0.00012 * np.maximum(0, epochs - 22) ** 2\nplt.plot(epochs, train, label=\"training\")\nplt.plot(epochs, validation, label=\"validation\")\nplt.axvline(epochs[validation.argmin()], color=\"gray\", linestyle=\"--\")\nplt.xlabel(\"Epoch\"); plt.ylabel(\"Loss\"); plt.legend()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/learning-curves-1.png\" width=\"623\" height=\"475\" alt=\"find the best epoch\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The training loss goes down all the time. The validation loss goes down, then up.</li><li><code>validation.argmin()</code> gives the position of the smallest value, and <code>axvline</code> draws a dashed line there.</li></ul><p>After the dashed line, the network improves only on the examples that it already knows. (These curves are drawn with a formula, to have a clean example.)</p><h3>What to change</h3><ul><li><strong>Underfitting:</strong> more neurons or layers, more epochs, a better learning rate, better features.</li><li><strong>Overfitting:</strong> stop earlier, dropout, regularization, a smaller network, more data.</li><li><strong>Jumps:</strong> a smaller learning rate, or a bigger batch.</li></ul><h3>Loss or accuracy?</h3><p>Look at both. The accuracy is easy to understand, but it moves in jumps. The loss is more sensitive. It can go up while the accuracy stays the same: the network makes the same number of mistakes, but it is more sure of them.</p><h3>Compare in the same conditions</h3><p>Compute the two losses at the end of the epoch, with the same weights. If you use the mean of the losses during the epoch for the training line, it is a little late, and it can be above the validation line.</p>"
}
],
"begin": "now = (0.99, 0.86)            # training, validation\nlater = (1.00, 0.85)\n\n# write your code here\n",
"solved": [
{
"h": "<p>The training accuracy is 0.99 and the validation accuracy is 0.86. After 100 more epochs, they are 1.00 and 0.85. A friend says: \"we need more epochs\". Are they right?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The training is almost perfect,</strong> so the network is powerful enough.</li><li><strong>The gap is big:</strong> 0.13. This is overfitting.</li><li><strong>More epochs</strong> made the gap bigger: 0.15.</li><li><strong>Answer:</strong> no. Use dropout or regularization, a smaller network, or more data.</li></ol>"
}
],
"solution": [
{
"c": "# now, and after 100 more epochs\nfor train, validation in [(0.99, 0.86), (1.00, 0.85)]:\n    # the gap grows, so more epochs do not help\n    print(f\"training {train:.2f}  validation {validation:.2f}  gap {train - validation:.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>training 0.99  validation 0.86  gap 0.13\ntraining 1.00  validation 0.85  gap 0.15</pre></div></div>"
}
],
"starter": "def diagnose(train, validation):\n    pass\n\ndef best_epoch(validation):\n    pass\n\n\nprint(diagnose([0.7, 0.4, 0.2, 0.1], [0.7, 0.45, 0.3, 0.29]))\nprint(best_epoch([0.7, 0.45, 0.3, 0.35]))\n",
"tests": "d = diagnose([.7, .4, .2, .1], [.7, .45, .3, .29])\nassert d is not None, \"diagnose returns nothing yet.\"\nassert d == \"good\", f\"This one is good: the training goes down and the validation too. You said {d}.\"\nassert diagnose([.7, .68, .66], [.7, .69, .67]) == \"underfitting\", \"The training loss is still 0.66 after a start at 0.7: underfitting.\"\nassert diagnose([.7, .3, .1, .02], [.7, .4, .3, .5]) == \"overfitting\", \"The validation went from 0.3 to 0.5 at the end: overfitting.\"\nassert diagnose([.7, .3, .1], [.7, .3, .35]) == \"good\", \"0.35 is less than 1.2 times 0.3, so it is still good.\"\nassert diagnose([.7, 2.5, 9.], [.7, .5, 11.]) == \"unstable\", \"The training loss finished higher than at the start: unstable. Check this first.\"\nassert diagnose([.7, .3, .1, .02], [.7, .3, .5, .32]) == \"good\", \"Compare the LAST validation loss with the smallest one, not the biggest.\"\nb = best_epoch([.7, .45, .3, .35])\nassert b == 3, f\"The smallest loss, 0.3, is the third one: epoch 3. You said {b}. The first epoch is number 1.\"\nassert best_epoch([.5, .2, .2]) == 2, \"If two epochs are equal, take the first one.\"\n",
"practice": [
{
"h": "<p>Write <code>diagnose(train, validation)</code>. The two lists contain the loss of each epoch. Return a text, and check in this order:</p><ol><li><code>&quot;unstable&quot;</code> if the last training loss is bigger than the first one</li><li><code>&quot;underfitting&quot;</code> if the last training loss is more than half of the first one</li><li><code>&quot;overfitting&quot;</code> if the last validation loss is more than 1.2 times the <strong>smallest</strong> validation loss</li><li><code>&quot;good&quot;</code> in the other cases</li></ol><p>Write also <code>best_epoch(validation)</code>: the number of the epoch with the smallest validation loss. The first epoch is number 1.</p>"
}
],
"hints": [
"<code>train[-1]</code> is the last loss and <code>train[0]</code> is the first one.",
"Four <code>if</code> in the order of the list, each one with a <code>return</code>.",
"<code>validation.index(min(validation)) + 1</code>."
],
"quiz": [
{
"q": "The training loss goes down, and the validation loss goes up again. What is it?",
"right": "overfitting",
"wrong": [
"underfitting",
"a good training"
],
"see": 0,
"why": "The network improves only on the examples that it already knows."
},
{
"q": "The two losses stay high. What do you try?",
"right": "more neurons or better features",
"wrong": [
"dropout",
"a smaller network"
],
"see": 1,
"why": "This is underfitting. The two others help against overfitting."
},
{
"q": "The accuracy stays the same, but the validation loss goes up. What does it mean?",
"right": "the network is more sure of its mistakes",
"wrong": [
"the network is better",
"this is impossible"
],
"see": 2,
"why": "The loss is more sensitive than the accuracy."
}
],
"summary": [
{
"h": "<p>Draw the loss of the training and of the validation after each epoch. The two lines tell you what to change.</p><h3>What to remember</h3><ul><li>The two go down together: good, continue.</li><li>Training goes down and validation goes up: overfitting.</li><li>The two stay high: underfitting.</li><li>The loss can become worse while the accuracy stays the same: the network is more sure of its mistakes.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Early stopping": {
"level": 2,
"overview": [
{
"h": "<p>How many epochs should you train? <strong>Early stopping</strong> answers for you: stop when the validation loss does not improve any more, and keep the best weights.</p><p>It is the simplest protection against overfitting.</p>"
}
],
"course": [
{
"h": "<h3>The method</h3><ol><li>After each epoch, compute the validation loss.</li><li>If it is the best so far, <strong>save a copy</strong> of the weights and put the counter back to 0.</li><li>If not, add 1 to the counter.</li><li>When the counter arrives at the <strong>patience</strong>, stop.</li><li>Put the best weights back in the network.</li></ol><h3>Patience</h3><p>The validation loss is not a clean curve. It can go up for one epoch and down again at the next. A patience of 1 stops too early. A usual value is between 5 and 20 epochs.</p><p><strong>Example: how long do we wait?</strong></p>"
},
{
"c": "losses = [0.60, 0.45, 0.47, 0.40, 0.38, 0.39, 0.41, 0.40, 0.43, 0.30]\nfor patience in (1, 3, 6):\n    best, waiting = float(\"inf\"), 0\n    for epoch, loss in enumerate(losses, 1):\n        if loss < best:\n            best, waiting = loss, 0\n        else:\n            waiting += 1\n        if waiting == patience:\n            break\n    print(f\"patience {patience}: stops at epoch {epoch}, best loss {best}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>patience 1: stops at epoch 3, best loss 0.45\npatience 3: stops at epoch 8, best loss 0.38\npatience 6: stops at epoch 10, best loss 0.3</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>best</code> starts at <code>inf</code>, which is bigger than any number. So the first loss is always better.</li><li>When the loss is better, <code>waiting</code> goes back to 0. If not, it goes up by 1.</li><li>With a patience of 3, three bad epochs follow 0.38, so it stops at epoch 8.</li></ul><p>With a patience of 1 we miss a lot. With 3 we miss the last improvement. With 6 we find it, but we wait longer.</p><h3>Copy the weights!</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>best = weights              the same arrays: they continue to change\nbest = [w.copy() for w in weights]    a real copy</pre></div></div>"
},
{
"h": "<p>You update the arrays in place, so without <code>.copy()</code> your \"best\" weights are always the last ones. No error message tells you.</p><h3>Is the validation still honest?</h3><p>You used it to choose the epoch, so its score is a little too good. For the final grade, use a test part that chose nothing.</p>"
}
],
"begin": "losses = [0.31, 0.30, 0.29999, 0.29998, 0.29997]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Two tiny improvements in a row, 0.30000 then 0.29999: should they count as \"better\"?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>With <code>loss &lt; best</code></strong> they count, and the training can continue for a very long time for nothing.</li><li><strong>Add a minimum:</strong> the loss must go down by at least <code>min_delta</code>, for example 0.001.</li><li><strong>So the test is</strong> <code>loss &lt; best - min_delta</code>.</li></ol>"
}
],
"solution": [
{
"c": "# the loss after each epoch\nlosses = [0.31, 0.30, 0.29999, 0.29998, 0.29997]\n# without a minimum, then with a minimum of 0.001\nfor min_delta in (0, 0.001):\n    # no best loss yet, and no improvement\n    best, better = float(\"inf\"), 0\n    # take the losses one by one\n    for loss in losses:\n        # is it better by more than the minimum?\n        if loss < best - min_delta:\n            # keep it, and count one improvement\n            best, better = loss, better + 1\n    # compare the two rules\n    print(f\"min_delta {min_delta}: {better} improvements, best {best}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>min_delta 0: 5 improvements, best 0.29997\nmin_delta 0.001: 2 improvements, best 0.3</pre></div></div>"
}
],
"starter": "import numpy as np\n\nclass EarlyStopping:\n    def __init__(self, patience=5, min_delta=0):\n        pass\n\n    def step(self, loss, params):\n        pass\n\n\nstopper = EarlyStopping(patience=2)\nw = np.array([0.0])\nfor epoch, loss in enumerate([0.6, 0.4, 0.5, 0.45, 0.3], 1):\n    w += 1\n    if stopper.step(loss, [w]):\n        print(\"stop at epoch\", epoch, \"| best weights:\", stopper.best_params)\n        break\n",
"tests": "import numpy as np\ndef go(losses, **k):\n    s, w = EarlyStopping(**k), np.array([0.])\n    for e, l in enumerate(losses, 1):\n        w += 1\n        r = s.step(l, [w])\n        assert r is not None, \"step should return True or False at every call.\"\n        if r: return s, e\n    return s, None\ns, e = go([.6, .4, .5, .45, .3], patience=2)\nassert e == 4, f\"With a patience of 2, the losses 0.6, 0.4, 0.5, 0.45 should stop at epoch 4. \" + (f\"You stop at {e}.\" if e else \"You do not stop.\")\nassert s.best_loss == .4, f\"best_loss should be 0.4, but it is {s.best_loss}.\"\nassert s.best_epoch == 2, f\"best_epoch should be 2, but it is {s.best_epoch}.\"\nassert s.best_params is not None and np.allclose(s.best_params[0], [2]), f\"The best weights should be those of epoch 2, [2.], but you kept {s.best_params}. Did you use .copy()?\"\ns, e = go([.6, .7, .5, .7, .4, .7], patience=2)\nassert e is None, \"Put the counter back to 0 when the loss improves.\"\ns, e = go([.5, .4999, .4998, .4997], patience=3, min_delta=.01)\nassert e == 4 and s.best_loss == .5, \"With min_delta = 0.01, an improvement of 0.0001 does not count.\"\ns, e = go([.5] * 6)\nassert e == 6, \"The default patience is 5. An equal loss is not better.\"\ns, e = go([.5, float(\"nan\"), float(\"nan\")], patience=2)\nassert e == 3, \"A loss that is nan is not better.\"\n",
"practice": [
{
"h": "<p>Write the class <code>EarlyStopping</code>:</p><ul><li><code>EarlyStopping(patience=5, min_delta=0)</code></li><li><code>step(loss, params)</code> is called after each epoch. <code>params</code> is a list of arrays. It returns <code>True</code> if the training must stop, else <code>False</code>.</li><li>a loss is better if <code>loss &lt; self.best_loss - min_delta</code></li><li>it keeps <code>best_loss</code> (at the start: infinity), <code>best_params</code> (real copies) and <code>best_epoch</code> (the first epoch is number 1)</li></ul>"
}
],
"hints": [
"In <code>__init__</code>: <code>best_loss = float(&quot;inf&quot;)</code>, <code>best_params = None</code>, and two counters at 0.",
"<code>[p.copy() for p in params]</code> for the copies.",
"At the end of <code>step</code>: <code>return self.waiting &gt;= self.patience</code>."
],
"quiz": [
{
"q": "Which loss do you follow?",
"right": "the validation loss",
"wrong": [
"the training loss",
"the test loss"
],
"see": 0,
"why": "Stop when it does not improve any more."
},
{
"q": "What is the patience?",
"right": "how many epochs you wait without a better score",
"wrong": [
"the time of one epoch",
"the total number of epochs"
],
"see": 1,
"why": "A patience of 1 stops too early, because the curve is not clean."
},
{
"q": "Why do you need <code>.copy()</code> for the best weights?",
"right": "else they continue to change with the training",
"wrong": [
"to save memory",
"to make them smaller"
],
"see": 2,
"why": "Without it, your \"best\" weights are always the last ones."
}
],
"summary": [
{
"h": "<p>Stop the training when the validation loss does not improve any more, and keep the best weights.</p><h3>What to remember</h3><ul><li>Follow the <strong>validation</strong> loss, and not the training loss.</li><li>The patience is how many epochs you wait without a better score.</li><li>Make a real copy of the best weights, or they change with the training.</li></ul>"
}
]
},
"multilayer-perceptron::Training::Dropout": {
"level": 2,
"overview": [
{
"h": "<p><strong>Dropout</strong> turns off some neurons at random at each step of the training. The next step turns off others.</p><p>No neuron can count on one particular neighbour, so the network learns more general rules. It fights overfitting.</p>"
}
],
"course": [
{
"h": "<h3>How it works</h3><p>p is the probability to turn off a neuron. Usual values: 0.1 to 0.5.</p><p><strong>Example: turn off some neurons</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\nA = np.ones((2, 8))\np = 0.5\nkeep = rng.random(A.shape) >= p\nprint(keep.astype(int))\nprint(A * keep / (1 - p))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[[1 0 0 0 1 1 1 1]\n [1 1 1 0 1 0 1 0]]\n[[2. 0. 0. 0. 2. 2. 2. 2.]\n [2. 2. 2. 0. 2. 0. 2. 0.]]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>rng.random(...) &gt;= p</code> gives True about one time of two. True means: the neuron stays.</li><li>In the first row, 3 neurons are off.</li><li>We divide by 1 - 0.5, so the neurons that stay are 2 times bigger. The total stays about the same.</li></ul><h3>Why divide by 1 − p?</h3><p>With p = 0.5, half of the values are 0, so the next layer receives half of the sum. We multiply the others by 2 to keep the same mean. This is called <strong>inverted dropout</strong>, and it is the version that everybody uses.</p><h3>Training and prediction are different</h3><ul><li><strong>Training:</strong> neurons are turned off at random.</li><li><strong>Prediction:</strong> all the neurons work, and there is nothing to change, because we already divided during the training.</li></ul><p>If you forget this, your network gives a different answer each time that you ask the same question. In PyTorch, <code>model.eval()</code> does this job.</p><h3>Where to put it?</h3><p>After the activation of the hidden layers. Never on the output layer. On the input, use it rarely, and with a small p.</p><h3>In the backpropagation</h3><p>A neuron that is off has no influence on the loss, so its gradient is 0. Use <strong>the same mask</strong> as in the forward pass: <code>G = G * keep / (1 - p)</code>.</p>"
}
],
"begin": "import numpy as np\n\nrng = np.random.default_rng(0)\nA = np.full(100_000, 3.0)          # the outputs of a layer\n\n# write your code here\n",
"solved": [
{
"h": "<p>Check with an experiment that inverted dropout keeps the mean of a layer, and that without the division it does not.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Take many values</strong> with a mean that we know: 3.</li><li><strong>Apply the mask</strong> with p = 0.2, with and without the division.</li><li><strong>Compare the means:</strong> 3 × 0.8 = 2.4 without the division, and 3 with it.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# the outputs of a layer, all 3\nA = np.full(100_000, 3.0)\n# True for about 80% of the places\nkeep = rng.random(A.shape) >= 0.2\n# the mean falls to about 2.4\nprint(\"without the division:\", (A * keep).mean().round(2))\n# divide by the part that stays: the mean is about 3 again\nprint(\"with the division:   \", (A * keep / 0.8).mean().round(2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>without the division: 2.4\nwith the division:    3.0</pre></div></div>"
}
],
"starter": "import numpy as np\n\nclass Dropout:\n    def __init__(self, p, seed=0):\n        pass\n\n    def forward(self, A):\n        pass\n\n    def backward(self, G):\n        pass\n\n\nlayer = Dropout(0.5)\nprint(layer.forward(np.ones((2, 6))))\n",
"tests": "import numpy as np\nd = Dropout(.25)\nassert getattr(d, \"training\", None) is True, \"self.training should be True at the start.\"\nA = np.full((200, 200), 3.); keep = A.copy()\nr = d.forward(A)\nassert r is not None, \"forward returns nothing yet.\"\nassert np.array_equal(A, keep), \"Do not change A. Return a new array.\"\noff = (r == 0).mean()\nassert abs(off - .25) < .02, f\"With p = 0.25, about 25% of the values should be 0. You have {off:.0%}. p is the probability to turn OFF a neuron.\"\nassert np.allclose(r[r != 0], 4), f\"The other values should be 3 / 0.75 = 4, but they are {r[r != 0][0]:.2f}.\"\ng = d.backward(np.ones_like(A))\nassert g is not None, \"backward returns nothing yet.\"\nassert np.array_equal(g == 0, r == 0), \"backward should use the same mask as the last forward.\"\nassert np.allclose(g[g != 0], 4 / 3), \"In backward, divide by 1 - p too.\"\nassert not np.array_equal(d.forward(A) == 0, r == 0), \"Two calls gave the same mask. Create the generator in __init__, not in forward.\"\nd.training = False\nassert np.array_equal(d.forward(A), A), \"When training is False, forward returns A without any change.\"\nassert np.array_equal(d.backward(A), A), \"When training is False, backward returns G without any change.\"\nassert np.array_equal(Dropout(0).forward(A), A), \"With p = 0, nothing is turned off.\"\n",
"practice": [
{
"h": "<p>Write the class <code>Dropout</code>, one layer that you can put in a network:</p><ul><li><code>Dropout(p, seed=0)</code></li><li><code>self.training</code> is <code>True</code> at the start. The user can change it.</li><li><code>forward(A)</code>: in training, a new random mask at each call, and the division by 1 − p. If <code>training</code> is <code>False</code>, return A without any change.</li><li><code>backward(G)</code>: use the mask of the last <code>forward</code>. If <code>training</code> is <code>False</code>, return G.</li></ul>"
}
],
"hints": [
"In <code>__init__</code>: <code>self.rng = np.random.default_rng(seed)</code>.",
"Save the full factor: <code>self.mask = (self.rng.random(A.shape) &gt;= self.p) / (1 - self.p)</code>.",
"Then <code>A * self.mask</code> and <code>G * self.mask</code>."
],
"quiz": [
{
"q": "What does dropout do during the training?",
"right": "it turns off some neurons at random",
"wrong": [
"it removes the bad examples",
"it deletes the last layer"
],
"see": 0,
"why": "So no neuron can count on one particular neighbour."
},
{
"q": "What happens with dropout when you predict?",
"right": "all the neurons work",
"wrong": [
"half of the neurons are off",
"the output layer is off"
],
"see": 2,
"why": "In PyTorch, <code>model.eval()</code> does this."
},
{
"q": "With p = 0.5, why do we multiply the other neurons by 2?",
"right": "to keep the same mean",
"wrong": [
"to learn two times faster",
"to make more noise"
],
"see": 1,
"why": "Half of the values are 0, so the sum would be too small."
}
],
"summary": [
{
"h": "<p>Dropout turns off some neurons at random during the training. So the network cannot count on only some of them.</p><h3>What to remember</h3><ul><li>It helps against overfitting.</li><li>Only in the training. In the prediction, all the neurons work.</li><li>The neurons that stay are divided by (1 − p), to keep the same mean.</li></ul>"
}
]
},
"multilayer-perceptron::PyTorch::Tensors": {
"level": 3,
"overview": [
{
"h": "<p><strong>PyTorch</strong> is the library that most AI teams use to build neural networks. Its basic object is the <strong>tensor</strong>: a NumPy array that can also run on a GPU and compute its own gradients.</p><p><strong>Important:</strong> the real PyTorch does not run inside a web page. This page uses a small imitation with the same names. The commands of these lessons are written the same way in the real one. The random numbers and some error messages are different, and the imitation knows only a small part of PyTorch. So run your code on your computer too.</p>"
}
],
"course": [
{
"h": "<h3>Install the real one</h3><p>On your computer, in your venv:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>pip install torch</pre></div></div>"
},
{
"h": "<h3>Almost like NumPy</h3><p><strong>Example 1: the first tensors</strong></p>"
},
{
"c": "import torch\n\nx = torch.tensor([[1.0, 2.0], [3.0, 4.0]])\nprint(x.shape, x.dtype)\nprint(x @ x)\nprint(x.mean(dim=0), x.sum(dim=1, keepdim=True))\nprint(torch.zeros(2, 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>torch.Size([2, 2]) torch.float32\ntensor([[ 7., 10.],\n        [15., 22.]])\ntensor([2., 3.]) tensor([[3.],\n        [7.]])\ntensor([[0., 0., 0.],\n        [0., 0., 0.]])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>torch.Size([2, 2])</code> is the shape, and <code>float32</code> is the type.</li><li><code>dim</code> in PyTorch is <code>axis</code> in NumPy. <code>dim=0</code> gives the mean of each column: 2 and 3.</li><li><code>keepdim=True</code> keeps the sums as a column: 3 and 7.</li></ul><div class=\"scroll\"><table><tr><th>NumPy</th><th>PyTorch</th></tr><tr><td><code>axis=1</code></td><td><code>dim=1</code></td></tr><tr><td><code>keepdims=True</code></td><td><code>keepdim=True</code></td></tr><tr><td><code>a.astype(&quot;float32&quot;)</code></td><td><code>a.float()</code> or <code>a.to(torch.float32)</code></td></tr><tr><td><code>np.concatenate</code></td><td><code>torch.cat</code></td></tr><tr><td><code>float(a.sum())</code></td><td><code>a.sum().item()</code></td></tr></table></div><h3>Types are strict</h3><p>NumPy uses float64. PyTorch layers use <strong>float32</strong>. If you mix them, you get an error:</p><p><strong>Example 2: two types that do not mix</strong></p>"
},
{
"c": "import numpy as np\nimport torch\n\na = torch.tensor(np.array([[1.0, 2.0]]))\nw = torch.ones(2, 1)\nprint(a.dtype, w.dtype)\ntry:\n    a @ w\nexcept RuntimeError as e:\n    print(\"error:\", e)\nprint(a.float() @ w)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>torch.float64 torch.float32\nerror: mat1 and mat2 must have the same dtype, but got Double and Float\ntensor([[3.]])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The tensor from NumPy is <code>float64</code> (Double), and the one from PyTorch is <code>float32</code> (Float).</li><li>The multiplication gives an error that names the two types.</li><li><code>a.float()</code> changes the first one into float32. Now it works: 1 × 1 + 2 × 1 = 3.</li></ul><p>The two rules to remember: features are <code>float32</code>, and class numbers are <code>int64</code> (also called long).</p><h3>From NumPy and back</h3><ul><li><code>torch.tensor(array)</code> makes a copy.</li><li><code>torch.from_numpy(array)</code> shares the memory: if you change one, the other changes too.</li><li><code>tensor.numpy()</code> goes back to NumPy.</li></ul><h3>max gives two things</h3><p><code>x.max(dim=1)</code> returns the values <strong>and</strong> their positions. If you want only the positions, use <code>x.argmax(dim=1)</code>.</p>"
}
],
"begin": "import torch\n\nscores = torch.tensor([[2.0, 1.0], [0.3, 0.9], [1.5, -1.0]])\ny = torch.tensor([0, 1, 1])\n\n# write your code here\n",
"solved": [
{
"h": "<p>You have the scores of 3 examples for 2 classes, and the right answers. Compute the accuracy with tensors.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The guess</strong> is the position of the best score in each row: <code>argmax(dim=1)</code>.</li><li><strong>Compare</strong> with the right answers: a tensor of True and False.</li><li><strong>The mean</strong> of a bool tensor is an error in PyTorch, so use <code>.float()</code> first.</li><li><strong><code>.item()</code></strong> gives a normal Python number.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n\n# one row for each example, one column for each class\nscores = torch.tensor([[2.0, 1.0], [0.3, 0.9], [1.5, -1.0]])\n# the right answers\ny = torch.tensor([0, 1, 1])\n# the place of the biggest score in each row, compared with y\nright = scores.argmax(dim=1) == y\n# True or False for each example\nprint(right)\n# True counts as 1, so the mean is the accuracy\nprint(\"accuracy:\", round(right.float().mean().item(), 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>tensor([ True,  True, False])\naccuracy: 0.667</pre></div></div>"
}
],
"starter": "import numpy as np\nimport torch\n\ndef prepare(features, labels):\n    pass\n\n\ntable = np.array([[1.0, 100.0], [2.0, 300.0], [3.0, 200.0]])\nprint(prepare(table, [\"M\", \"B\", \"M\"]))\n",
"tests": "import numpy as np, torch\nt = np.array([[1., 100.], [2., 300.], [3., 200.], [9., 0.]]); keep = t.copy()\nr = prepare(t, [\"M\", \"B\", \"M\", \"B\"])\nassert r is not None and len(r) == 2, \"Return two tensors: X and y.\"\nX, y = r\nassert isinstance(X, torch.Tensor) and isinstance(y, torch.Tensor), \"X and y must be tensors, not NumPy arrays.\"\nassert X.dtype == torch.float32, f\"X should be torch.float32, but it is {X.dtype}.\"\nassert y.dtype == torch.int64, f\"y should be torch.int64, but it is {y.dtype}.\"\nassert y.tolist() == [1, 0, 1, 0], f\"y should be [1, 0, 1, 0], but it is {y.tolist()}.\"\nassert X.shape == (4, 2), f\"X should have the shape (4, 2), but it has {tuple(X.shape)}.\"\nwant = (t - t.mean(0)) / t.std(0)\nassert np.allclose(X.numpy(), want, atol=1e-4), \"X is not standardized correctly. Work column by column with dim=0, and use unbiased=False.\"\nassert np.array_equal(t, keep), \"Do not change the table that you receive.\"\n",
"practice": [
{
"h": "<p>Write <code>prepare(features, labels)</code>. It receives a NumPy table of floats, and a list of letters <code>&quot;M&quot;</code> and <code>&quot;B&quot;</code>. It returns two tensors <code>(X, y)</code>:</p><ul><li>X is <code>float32</code>, and <strong>standardized</strong> with tensor operations: each column has a mean of 0 and a std of 1. Use <code>std(dim=0, unbiased=False)</code>, which divides by n like NumPy.</li><li>y is <code>int64</code>: 1 for <code>&quot;M&quot;</code> and 0 for <code>&quot;B&quot;</code></li></ul>"
}
],
"hints": [
"<code>X = torch.tensor(features, dtype=torch.float32)</code>.",
"<code>(X - X.mean(dim=0)) / X.std(dim=0, unbiased=False)</code>.",
"A list like <code>[1 if l == &quot;M&quot; else 0 for l in labels]</code> gives an int64 tensor."
],
"real": [
{
"h": "<p><strong>In this page:</strong> a small imitation of PyTorch, written with NumPy. It has the names of the lessons, and not much more. It was never compared number by number with the real library. <strong>In the real one:</strong> hundreds of other functions, a GPU, and other random numbers. So your loss will not have exactly the same values as here.</p><ol><li>In your venv: <code>pip install torch</code></li><li>Put this in a file <code>check.py</code>, and run it:</li></ol>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>import torch\n\nprint(torch.__version__)\nx = torch.tensor([[1.0, 2.0], [3.0, 4.0]], requires_grad=True)\n(x ** 2).sum().backward()\nprint(x.grad)</pre></div></div>"
},
{
"h": "<p>You should see the version, and then <code>tensor([[2., 4.], [6., 8.]])</code>. If this works, copy one exercise of this step in a file and run it there too.</p>"
}
],
"quiz": [
{
"q": "What is <code>axis=1</code> of NumPy called in PyTorch?",
"right": "<code>dim=1</code>",
"wrong": [
"<code>row=1</code>",
"<code>axis=1</code> only"
],
"see": 1,
"why": "Most of the rest is almost like NumPy."
},
{
"q": "Your features come from NumPy, and the layer refuses them. What is the usual reason?",
"right": "they are float64, and the layer wants float32",
"wrong": [
"they have no names",
"they are too small"
],
"see": 2,
"why": "Use <code>.float()</code>. Class numbers must be <code>int64</code>."
},
{
"q": "You want only the position of the biggest score in each row. What do you write?",
"right": "<code>x.argmax(dim=1)</code>",
"wrong": [
"<code>x.max()</code>",
"<code>x.sort()</code>"
],
"see": 4,
"why": "<code>x.max(dim=1)</code> gives the values and the positions."
}
],
"summary": [
{
"h": "<p>A tensor is a NumPy array that can also run on a GPU and calculate its gradients.</p><h3>What to remember</h3><ul><li>Almost the same commands as NumPy, with <code>dim</code> in place of <code>axis</code>.</li><li>Features must be <code>float32</code>, and class numbers must be <code>int64</code>.</li><li><code>x.argmax(dim=1)</code> gives the position of the biggest score in each row.</li></ul>"
}
]
},
"multilayer-perceptron::PyTorch::Autograd": {
"level": 3,
"overview": [
{
"h": "<p><strong>Autograd</strong> computes the gradients for you. You write only the forward calculation. PyTorch remembers each operation in a graph, and <code>backward()</code> goes through it in the other direction.</p><p>It is the class <code>Value</code> that you wrote in the lesson \"Computational graph\", but for tensors.</p>"
}
],
"course": [
{
"h": "<h3>Three steps</h3><p><strong>Example 1: PyTorch finds the slope</strong></p>"
},
{
"c": "import torch\n\nw = torch.tensor(3.0, requires_grad=True)\nloss = (w * 2 - 10) ** 2\nloss.backward()\nprint(\"loss:\", loss.item(), \"| gradient:\", w.grad.item())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>loss: 16.0 | gradient: -16.0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The loss is (3 × 2 - 10)² = (-4)² = 16.</li><li><code>backward()</code> calculates the slope and puts it in <code>w.grad</code>: 2 × (-4) × 2 = -16.</li><li><code>.item()</code> takes the number out of the tensor.</li></ul><ol><li><code>requires_grad=True</code> says \"I want the slope for this one\".</li><li>Do the calculation. Each result has a <code>grad_fn</code>: the way back.</li><li><code>loss.backward()</code> writes the slopes in <code>.grad</code>.</li></ol><p>Check with the chain rule: 2 × (6 − 10) × 2 = −16.</p><h3>Gradients add up</h3><p>A second <code>backward()</code> does <strong>not</strong> replace <code>.grad</code>. It adds to it:</p><p><strong>Example 2: the gradients add up</strong></p>"
},
{
"c": "import torch\n\nw = torch.tensor(1.0, requires_grad=True)\nfor step in range(3):\n    loss = 5 * w\n    loss.backward()\n    print(\"without reset:\", w.grad.item())\nw.grad = None\n(5 * w).backward()\nprint(\"after the reset:\", w.grad.item())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>without reset: 5.0\nwithout reset: 10.0\nwithout reset: 15.0\nafter the reset: 5.0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The slope of <code>5 * w</code> is always 5.</li><li>But each <code>backward()</code> adds 5 to the old value: 5, 10, 15.</li><li>After <code>w.grad = None</code>, it starts again: 5.</li></ul><p>So put the gradients back to zero before each step. To forget it is the most famous PyTorch bug.</p><h3>Update without recording</h3><p>The update of the weights is not a part of the model. Do it in <code>torch.no_grad()</code>, so PyTorch does not record it:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>with torch.no_grad():\n    w -= rate * w.grad</pre></div></div>"
},
{
"h": "<p>Use <code>no_grad</code> for the predictions too: it is faster and it uses less memory.</p><h3>Leave the graph</h3><p><code>tensor.detach()</code> gives the same values without the graph. <code>.item()</code> gives a Python number. If you want to save the losses in a list, save <code>loss.item()</code>, not <code>loss</code>. If not, you keep all the graphs in memory.</p>"
}
],
"begin": "import torch\n\nz = torch.tensor([2.0, 1.0, -1.0], requires_grad=True)\nright = 1\n\n# write your code here\n",
"solved": [
{
"h": "<p>Use autograd to check the slope <code>P - Y</code> of softmax with cross-entropy, for one example.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Make the scores</strong> with <code>requires_grad=True</code>.</li><li><strong>Compute the loss</strong> by hand: softmax, then −log of the right one.</li><li><strong><code>backward()</code></strong>, then read <code>.grad</code>.</li><li><strong>Compare</strong> with P − Y.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n\n# requires_grad asks PyTorch to remember the calculations\nz = torch.tensor([2.0, 1.0, -1.0], requires_grad=True)\n# softmax: scores into probabilities\np = z.exp() / z.exp().sum()\n# the right answer is class 1\nloss = -p[1].log()\n# go backward\nloss.backward()\n# the slopes that PyTorch found\nprint(\"autograd:\", z.grad)\n# the formula gives the same numbers\nprint(\"P - Y:   \", p.detach() - torch.tensor([0.0, 1.0, 0.0]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>autograd: tensor([ 0.7054, -0.7405,  0.0351])\nP - Y:    tensor([ 0.7054, -0.7405,  0.0351])</pre></div></div>"
}
],
"starter": "import torch\n\ndef fit_line(x, y, rate, steps):\n    pass\n\n\nx = torch.tensor([0.0, 1.0, 2.0, 3.0])\ny = 2 * x + 1\nprint(fit_line(x, y, 0.1, 500))\n",
"tests": "import torch\nassert \".backward(\" in code, \"Use backward() to compute the gradients.\"\nx = torch.tensor([0., 1., 2., 3.])\nr = fit_line(x, 2 * x + 1, .1, 500)\nassert r is not None, \"fit_line returns nothing yet.\"\nassert len(r) == 2 and all(isinstance(v, float) for v in r), \"Return two Python floats. Use .item().\"\none = fit_line(x, 2 * x + 1, .1, 1)\nassert abs(one[0] - 1.7) < 1e-4 and abs(one[1] - .8) < 1e-4, f\"After one step from 0, a and b should be 1.7 and 0.8, but they are {one[0]:.3f} and {one[1]:.3f}. Is the loss the MEAN of the squares?\"\ntwo = fit_line(x, 2 * x + 1, .1, 2)\nassert abs(two[0] - 1.97) < 1e-3 and abs(two[1] - .93) < 1e-3, f\"The first step is right, but after two steps I expected 1.97 and 0.93, and I got {two[0]:.3f} and {two[1]:.3f}. Did you reset the gradients?\"\nassert abs(r[0] - 2) < .01 and abs(r[1] - 1) < .01, f\"The line is y = 2x + 1, but you found a = {r[0]:.3f} and b = {r[1]:.3f}.\"\n",
"practice": [
{
"h": "<p>Do your first project again, with autograd. Write <code>fit_line(x, y, rate, steps)</code>. x and y are float tensors.</p><ul><li>start with <code>a = 0</code> and <code>b = 0</code>, and the model is <code>a * x + b</code></li><li>the loss is the mean of the squared errors</li><li>use <code>backward()</code> for the gradients. Do not write the slopes by hand.</li><li>return two Python floats: <code>(a, b)</code></li></ul>"
}
],
"hints": [
"<code>a = torch.tensor(0.0, requires_grad=True)</code>, and the same for b.",
"Update in <code>with torch.no_grad():</code> with <code>a -= rate * a.grad</code>.",
"After the update: <code>a.grad = None</code> and <code>b.grad = None</code>."
],
"quiz": [
{
"q": "Where do you find the slope of <code>w</code> after <code>loss.backward()</code>?",
"right": "in <code>w.grad</code>",
"wrong": [
"in <code>loss</code>",
"in <code>w.shape</code>"
],
"see": 0,
"why": "It works because <code>w</code> has <code>requires_grad=True</code>."
},
{
"q": "You forget to put the gradients back to zero. What happens?",
"right": "the new gradients are added to the old ones",
"wrong": [
"PyTorch stops with an error",
"the gradients stay at 0"
],
"see": 1,
"why": "This is the most famous PyTorch bug."
},
{
"q": "What do you save in your list of losses?",
"right": "<code>loss.item()</code>",
"wrong": [
"<code>loss</code>",
"<code>loss.backward()</code>"
],
"see": 3,
"why": "With <code>loss</code>, you keep all the graphs in memory."
}
],
"summary": [
{
"h": "<p>You write only the forward calculation. PyTorch remembers it, and <code>backward()</code> calculates all the gradients.</p><h3>What to remember</h3><ul><li><code>requires_grad=True</code> says: I want the gradient of this tensor. It goes in <code>w.grad</code>.</li><li>The gradients are <strong>added</strong>, so put them back to zero before each step.</li><li>Use <code>loss.item()</code> to save the number, and <code>torch.no_grad()</code> when you only predict.</li></ul>"
}
]
},
"multilayer-perceptron::PyTorch::nn.Module": {
"level": 2,
"overview": [
{
"h": "<p><code>nn.Module</code> is the base class of every PyTorch model. You describe the layers in <code>__init__</code>, and the way of the data in <code>forward</code>.</p><p>PyTorch then finds all the weights, moves them to the GPU, saves them, and more.</p>"
}
],
"course": [
{
"h": "<h3>A layer</h3><p><code>nn.Linear(4, 16)</code> is your <code>X @ W + b</code>, with the weights already initialized.</p><p><strong>Example 1: one layer</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\nlayer = nn.Linear(4, 16)\nprint(layer)\nprint(\"weight\", layer.weight.shape, \"bias\", layer.bias.shape)\nprint(\"output\", layer(torch.zeros(5, 4)).shape)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Linear(in_features=4, out_features=16, bias=True)\nweight torch.Size([16, 4]) bias torch.Size([16])\noutput torch.Size([5, 16])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>bias=True</code> means that the layer also has a bias <code>b</code>.</li><li>There are 16 neurons with 4 weights each, and 16 biases.</li><li>5 examples with 4 features go in, and (5, 16) comes out.</li></ul><p>Be careful: PyTorch stores the weight as (outputs, inputs). It is your W turned around.</p><h3>A model</h3><p><strong>Example 2: a network with two layers</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\nclass Net(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.first = nn.Linear(4, 16)\n        self.last = nn.Linear(16, 2)\n\n    def forward(self, x):\n        x = torch.relu(self.first(x))\n        return self.last(x)\n\nmodel = Net()\nprint(model)\nprint(\"parameters:\", sum(p.numel() for p in model.parameters()))\nprint(model(torch.zeros(3, 4)).shape)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Net(\n  (first): Linear(in_features=4, out_features=16, bias=True)\n  (last): Linear(in_features=16, out_features=2, bias=True)\n)\nparameters: 114\ntorch.Size([3, 2])</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>__init__</code> creates the layers, and <code>forward</code> says how the data goes through them.</li><li>First layer: 4 × 16 + 16 = 80 parameters. Second one: 16 × 2 + 2 = 34. Together: 114.</li><li>3 examples go in, and each one gets 2 scores.</li><li><code>super().__init__()</code> is necessary, and it comes first.</li><li>Call <code>model(x)</code>, not <code>model.forward(x)</code>.</li><li>Only the layers saved in <code>self</code> are found. If you put layers in a normal Python list, <code>parameters()</code> does not see them, and they never learn. Use <code>nn.ModuleList</code> or <code>nn.Sequential</code>.</li></ul><h3>The short way</h3><p>When the data goes straight through, <code>nn.Sequential</code> is enough:</p><p><strong>Example 3: the short way</strong></p>"
},
{
"c": "from torch import nn\n\nmodel = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Dropout(0.2), nn.Linear(16, 2))\nprint(model)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Sequential(\n  (0): Linear(in_features=4, out_features=16, bias=True)\n  (1): ReLU()\n  (2): Dropout(p=0.2, inplace=False)\n  (3): Linear(in_features=16, out_features=2, bias=True)\n)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>nn.Sequential</code> runs its layers from the first to the last.</li><li>The numbers (0) to (3) are the positions of the layers.</li><li><code>Dropout(0.2)</code> turns off 20% of the neurons during the training.</li></ul><h3>No softmax at the end</h3><p>The model returns the raw scores, called <strong>logits</strong>. The loss <code>nn.CrossEntropyLoss</code> does the softmax itself, in a safe way. If you add a softmax in the model, it is done two times, and the network learns badly. No error tells you.</p>"
}
],
"begin": "from torch import nn\n\ndef build(sizes):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(build([4, 16, 16, 2]))\n",
"solved": [
{
"h": "<p>Build a model for any list of sizes, such as <code>[4, 16, 16, 2]</code>.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Take the sizes two by two:</strong> each pair is a <code>Linear</code>.</li><li><strong>After each one, a ReLU,</strong> except after the last one.</li><li><strong>Put them all in a list,</strong> then give the list to <code>nn.Sequential</code> with <code>*</code>.</li></ol>"
}
],
"solution": [
{
"c": "# the tools that we need\nfrom torch import nn\n\n# sizes is a list like [4, 16, 16, 2]\ndef build(sizes):\n    # the layers go here\n    layers = []\n    # each size with the next one\n    for n_in, n_out in zip(sizes, sizes[1:]):\n        # a linear layer, then its activation\n        layers += [nn.Linear(n_in, n_out), nn.ReLU()]\n    # without the last ReLU, because the end must give free scores\n    return nn.Sequential(*layers[:-1])\n\n# try it\nprint(build([4, 16, 16, 2]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Sequential(\n  (0): Linear(in_features=4, out_features=16, bias=True)\n  (1): ReLU()\n  (2): Linear(in_features=16, out_features=16, bias=True)\n  (3): ReLU()\n  (4): Linear(in_features=16, out_features=2, bias=True)\n)</pre></div></div>"
}
],
"starter": "import torch\nfrom torch import nn\n\nclass MLP(nn.Module):\n    def __init__(self, n_in, n_hidden, n_out, p=0.0):\n        super().__init__()\n\n    def forward(self, x):\n        pass\n\n    def probabilities(self, x):\n        pass\n\n\nmodel = MLP(4, 16, 2)\nprint(model)\n",
"tests": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nm = MLP(4, 16, 2)\nn = sum(p.numel() for p in m.parameters())\nassert n > 0, \"The model has no parameters. Save the layers in self, in __init__.\"\nassert n == 386, f\"4 → 16 → 16 → 2 has 386 parameters, but your model has {n}.\"\nx = torch.randn(50, 4)\nout = m(x)\nassert out is not None, \"forward returns nothing yet.\"\nassert out.shape == (50, 2), f\"The output should have the shape (50, 2), but it has {tuple(out.shape)}.\"\nassert out.min().item() < 0, \"No score is negative. Do not put a ReLU or a softmax after the last layer.\"\nlin = [k for k in m.modules() if isinstance(k, nn.Linear)]\nwith torch.no_grad():\n    a = lin[1](torch.relu(lin[0](x))); want = lin[2](torch.relu(a))\n    assert torch.allclose(m(x), want, atol=1e-5), \"The way through the layers is wrong. Check the ReLU after each hidden layer.\"\np = m.probabilities(x)\nassert p is not None, \"probabilities returns nothing yet.\"\nassert torch.allclose(p.sum(dim=1), torch.ones(50), atol=1e-5), \"The probabilities of each row must have a sum of 1: use dim=1.\"\nassert not p.requires_grad, \"probabilities should work without gradients: use torch.no_grad().\"\nd = MLP(4, 64, 2, p=.5)\ndrops = [k for k in d.modules() if isinstance(k, nn.Dropout)]\nassert drops, \"I do not see any nn.Dropout in the model.\"\nassert not torch.allclose(d(x), d(x)), \"With p = 0.5 in training mode, two calls should give different results. Do you use the dropout in forward?\"\nd.eval()\nassert torch.allclose(d(x), d(x)), \"After model.eval() the result should always be the same. Use nn.Dropout, saved in self.\"\n",
"practice": [
{
"h": "<p>Write the class <code>MLP(nn.Module)</code>. This time, make a class, not only a <code>Sequential</code>.</p><ul><li><code>MLP(n_in, n_hidden, n_out, p=0.0)</code></li><li>the data goes through: <code>Linear(n_in, n_hidden)</code>, ReLU, <code>Dropout(p)</code>, <code>Linear(n_hidden, n_hidden)</code>, ReLU, <code>Dropout(p)</code>, <code>Linear(n_hidden, n_out)</code></li><li>it returns the raw scores</li><li>add a method <code>probabilities(x)</code> that returns the softmax of the scores, without gradients</li></ul>"
}
],
"hints": [
"Three <code>nn.Linear</code> and one <code>nn.Dropout</code> in <code>__init__</code>. The same dropout layer can be used two times.",
"In <code>forward</code>: <code>x = self.drop(torch.relu(self.first(x)))</code>.",
"<code>self(x).softmax(dim=1)</code> inside <code>with torch.no_grad():</code>."
],
"quiz": [
{
"q": "What is <code>nn.Linear(4, 16)</code>?",
"right": "your <code>X @ W + b</code>, with 4 inputs and 16 outputs",
"wrong": [
"4 layers of 16 neurons",
"a straight line through 16 points"
],
"see": 0,
"why": "PyTorch stores the weight as (16, 4)."
},
{
"q": "You put the layers in a normal Python list in <code>self</code>. What happens?",
"right": "they never learn",
"wrong": [
"they learn faster",
"an error at the first line"
],
"see": 1,
"why": "<code>parameters()</code> does not see them. Use <code>nn.ModuleList</code> or <code>nn.Sequential</code>."
},
{
"q": "What should the model return for <code>nn.CrossEntropyLoss</code>?",
"right": "the raw scores",
"wrong": [
"the softmax of the scores",
"the name of the class"
],
"see": 3,
"why": "This loss does the softmax itself."
}
],
"summary": [
{
"h": "<p>Every PyTorch model is a class from <code>nn.Module</code>. The layers are in <code>__init__</code>, and the way of the data is in <code>forward</code>.</p><h3>What to remember</h3><ul><li><code>nn.Linear(4, 16)</code> is <code>x @ W + b</code>, with 4 inputs and 16 outputs.</li><li>Put a list of layers in <code>nn.ModuleList</code> or <code>nn.Sequential</code>. In a normal list, they never learn.</li><li>With <code>nn.CrossEntropyLoss</code>, return the raw scores, without softmax.</li></ul>"
}
]
},
"multilayer-perceptron::PyTorch::Dataset and DataLoader": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>Dataset</strong> answers two questions: how many examples are there, and what is example number i? A <strong>DataLoader</strong> uses it to make shuffled batches.</p><p>This is useful when the data is too big for the memory, for example thousands of photos: each photo is read only when it is needed.</p>"
}
],
"course": [
{
"h": "<h3>A Dataset</h3><p>Three methods are enough:</p><p><strong>Example 1: write your own dataset</strong></p>"
},
{
"c": "import torch\nfrom torch.utils.data import Dataset\n\nclass Squares(Dataset):\n    def __init__(self, n):\n        self.n = n\n\n    def __len__(self):\n        return self.n\n\n    def __getitem__(self, i):\n        return torch.tensor([float(i)]), i * i\n\ndata = Squares(5)\nprint(len(data), data[3])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>5 (tensor([3.]), 9)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>len(data)</code> calls <code>__len__</code>, so we get 5.</li><li><code>data[3]</code> calls <code>__getitem__(3)</code>. It gives the feature 3.0 and the answer 3 × 3 = 9.</li></ul><h3>A DataLoader</h3><p>It takes the examples one by one, puts them together in a batch, and shuffles at each epoch.</p><p><strong>Example 2: groups of 4</strong></p>"
},
{
"c": "import torch\nfrom torch.utils.data import DataLoader, TensorDataset\n\ntorch.manual_seed(0)\ndata = TensorDataset(torch.arange(10).float().reshape(10, 1), torch.arange(10))\nloader = DataLoader(data, batch_size=4, shuffle=True)\nprint(\"batches:\", len(loader))\nfor X, y in loader:\n    print(X.shape, y.tolist())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>batches: 3\ntorch.Size([4, 1]) [4, 6, 2, 7]\ntorch.Size([4, 1]) [3, 5, 9, 0]\ntorch.Size([2, 1]) [8, 1]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>10 examples in groups of 4 make 3 batches. The last one has only 2 examples.</li><li><code>shuffle=True</code> mixes the examples, so we see 4, 6, 2, 7 and not 0, 1, 2, 3.</li><li><code>torch.manual_seed(0)</code> gives the same random order each time.</li></ul><p>If your data is already in two tensors, <code>TensorDataset</code> is ready to use.</p><h3>The useful options</h3><div class=\"scroll\"><table><tr><th>Option</th><th>Meaning</th></tr><tr><td><code>batch_size</code></td><td>examples per batch</td></tr><tr><td><code>shuffle=True</code></td><td>for the training only</td></tr><tr><td><code>drop_last=True</code></td><td>no small batch at the end</td></tr><tr><td><code>num_workers</code></td><td>how many processes read the data. Start with 0.</td></tr></table></div><p>For the validation, <code>shuffle=False</code>: the order changes nothing in the score.</p><h3>A trap with the types</h3><p>If <code>__getitem__</code> returns a Python float, the DataLoader makes a float64 tensor, and your model refuses it. Return a float32 tensor.</p>"
}
],
"begin": "import torch\nfrom torch.utils.data import DataLoader, TensorDataset, random_split\n\ntorch.manual_seed(0)\ndata = TensorDataset(torch.randn(100, 4), torch.randint(0, 2, (100,)))\n\n# write your code here\n",
"solved": [
{
"h": "<p>Split a dataset into 80% for the training and 20% for the validation, then make the two loaders.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong><code>random_split</code></strong> cuts a dataset at random. Give it the parts.</li><li><strong>Fix the seed</strong> before it, so the split is always the same.</li><li><strong>Shuffle only the training loader.</strong></li><li><strong>Reminder from dslr:</strong> learn the mean and the std on the training part only.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch.utils.data import DataLoader, TensorDataset, random_split\n\n# the same random numbers each time\ntorch.manual_seed(0)\n# 100 examples with 4 features, and their answers\ndata = TensorDataset(torch.randn(100, 4), torch.randint(0, 2, (100,)))\n# cut it at random: 80 and 20\ntrain, validation = random_split(data, [80, 20])\n# groups of 16, mixed again at each epoch\ntrain_loader = DataLoader(train, batch_size=16, shuffle=True)\n# no mixing is needed for the validation\nval_loader = DataLoader(validation, batch_size=16)\n# 5 groups of 16, then 1 group of 16 and 1 of 4\nprint(len(train), len(validation), \"|\", len(train_loader), len(val_loader))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>80 20 | 5 2</pre></div></div>"
}
],
"starter": "import pandas as pd\nimport torch\nfrom torch.utils.data import DataLoader, Dataset\n\nclass TumorDataset(Dataset):\n    def __init__(self, path, mean=None, std=None):\n        pass\n\n    def __len__(self):\n        return 0\n\n    def __getitem__(self, i):\n        pass\n\n\ndata = TumorDataset(\"tumors.csv\")\nprint(len(data))\n",
"tests": "import numpy as np, pandas as pd, torch\nfrom torch.utils.data import DataLoader\ndf = pd.read_csv(\"tumors.csv\")\nd = TumorDataset(\"tumors.csv\")\nassert len(d) == 300, f\"len(data) should be 300, but it is {len(d)}.\"\ne = d[0]\nassert e is not None and len(e) == 2, \"data[0] should return two things: x and y.\"\nx, y = e\nassert isinstance(x, torch.Tensor), \"x should be a tensor.\"\nassert x.shape == (4,), f\"x should have 4 features, but its shape is {tuple(x.shape)}. The id and the diagnosis are not features.\"\nassert x.dtype == torch.float32, f\"x should be float32, but it is {x.dtype}.\"\nassert all(int(d[i][1]) == (df.diagnosis[i] == \"M\") for i in range(50)), \"y should be 1 for M and 0 for B.\"\nallx = torch.stack([d[i][0] for i in range(300)]).numpy()\nassert np.allclose(allx.mean(0), 0, atol=1e-3) and np.allclose(allx.std(0), 1, atol=.01), \"The features are not standardized: each column should have a mean of 0 and a std of 1.\"\nassert np.allclose(np.asarray(d.mean, dtype=float), df.iloc[:, 2:].mean(), atol=1e-3), \"Keep the mean of each feature in self.mean.\"\no = TumorDataset(\"tumors.csv\", mean=np.zeros(4), std=np.ones(4))\nassert np.allclose(o[3][0].numpy(), df.iloc[3, 2:].to_numpy(float), atol=1e-3), \"When mean and std are given, use them. This is how the validation data is prepared.\"\nX, Y = next(iter(DataLoader(d, batch_size=32, shuffle=True)))\nassert X.shape == (32, 4) and X.dtype == torch.float32, \"The DataLoader should give float32 batches of the shape (32, 4).\"\nassert Y.dtype == torch.int64, f\"The labels of a batch should be int64, but they are {Y.dtype}. Return an int.\"\n",
"practice": [
{
"h": "<p><code>tumors.csv</code> contains 300 invented tumors, with the columns <code>id, diagnosis, radius, texture, edge, spots</code>.</p><p>Write <code>TumorDataset(Dataset)</code>:</p><ul><li><code>TumorDataset(path, mean=None, std=None)</code> reads the file. If <code>mean</code> and <code>std</code> are not given, it computes them from its own data. It keeps them in <code>self.mean</code> and <code>self.std</code> (one value for each of the 4 features).</li><li><code>data[i]</code> returns <code>(x, y)</code>: x is a <strong>standardized</strong> float32 tensor with the 4 features, and y is 1 for <code>M</code> and 0 for <code>B</code></li><li>the <code>id</code> is not a feature</li></ul>"
}
],
"hints": [
"<code>df[[&quot;radius&quot;, &quot;texture&quot;, &quot;edge&quot;, &quot;spots&quot;]].to_numpy()</code> for the features.",
"Test with <code>if mean is None</code>. A test like <code>if not mean</code> does not work with arrays.",
"Do all the preparation in <code>__init__</code>, and keep two tensors in <code>self</code>. Then <code>__getitem__</code> has one line."
],
"quiz": [
{
"q": "Which two questions does a Dataset answer?",
"right": "how many examples, and what is example number i",
"wrong": [
"how many layers, and how many epochs",
"which loss, and which rate"
],
"see": 0,
"why": "These are <code>__len__</code> and <code>__getitem__</code>."
},
{
"q": "Where do you use <code>shuffle=True</code>?",
"right": "only for the training",
"wrong": [
"only for the validation",
"for both"
],
"see": 2,
"why": "For the validation, the order changes nothing in the score."
},
{
"q": "What does a DataLoader give you at each turn?",
"right": "one batch",
"wrong": [
"one layer",
"the full dataset"
],
"see": 1,
"why": "It puts several examples together in one tensor."
}
],
"summary": [
{
"h": "<p>A Dataset knows the examples one by one. A DataLoader makes batches from it.</p><h3>What to remember</h3><ul><li><code>__len__</code> says how many examples there are, and <code>__getitem__</code> gives example number i.</li><li><code>shuffle=True</code> for the training only.</li><li>The data is read only when it is needed, so a very big dataset is possible.</li></ul>"
}
]
},
"multilayer-perceptron::PyTorch::Training loop": {
"level": 3,
"overview": [
{
"h": "<p>PyTorch has no <code>fit</code> function. You write the <strong>training loop</strong> yourself: it is always the same five lines.</p><p>Learn them by heart. You will write them in every project.</p>"
}
],
"course": [
{
"h": "<h3>Why these five lines?</h3><p>Each line has a job. The best way to understand it is to see what happens without it:</p><div class=\"scroll\"><table><tr><th>You forget</th><th>What you see</th></tr><tr><td><code>zero_grad()</code></td><td>the old gradients are added to the new ones, and the loss jumps</td></tr><tr><td>the forward pass</td><td>there is no guess, so nothing to measure</td></tr><tr><td>the loss</td><td>the model does not know if it is wrong</td></tr><tr><td><code>backward()</code></td><td>there are no gradients, so nothing moves</td></tr><tr><td><code>step()</code></td><td>the gradients exist, but the weights never change: the loss stays the same</td></tr></table></div><p>The first one surprises everybody. PyTorch <strong>adds</strong> the gradients, it does not replace them:</p><p><strong>Example 1: forget the reset</strong></p>"
},
{
"c": "import torch\n\nw = torch.tensor(3.0, requires_grad=True)\nfor i in range(3):\n    loss = w * 2\n    loss.backward()\n    print(\"gradient:\", w.grad.item())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>gradient: 2.0\ngradient: 4.0\ngradient: 6.0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The slope of <code>w * 2</code> is always 2.</li><li>PyTorch adds each new gradient to the old one: 2, 4, 6.</li></ul><p>The right answer is 2 each time. Without <code>zero_grad</code>, you get 2, then 4, then 6.</p><h3>The five lines</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>for X, y in loader:\n    optimizer.zero_grad()          1. forget the old gradients\n    scores = model(X)              2. forward\n    loss = loss_function(scores, y)  3. how wrong?\n    loss.backward()                4. compute the gradients\n    optimizer.step()               5. update the weights</pre></div></div>"
},
{
"h": "<h3>A full example</h3><p><strong>Example 2: train a small network</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\nfrom torch.utils.data import DataLoader, TensorDataset\n\ntorch.manual_seed(0)\nX = torch.randn(400, 2)\ny = (X[:, 0] * X[:, 1] > 0).long()\nloader = DataLoader(TensorDataset(X, y), batch_size=32, shuffle=True)\n\nmodel = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 2))\noptimizer = torch.optim.Adam(model.parameters(), lr=0.01)\nloss_function = nn.CrossEntropyLoss()\n\nfor epoch in range(1, 31):\n    model.train()\n    total = 0\n    for X_batch, y_batch in loader:\n        optimizer.zero_grad()\n        loss = loss_function(model(X_batch), y_batch)\n        loss.backward()\n        optimizer.step()\n        total += loss.item() * len(y_batch)\n    if epoch in (1, 5, 10, 30):\n        print(f\"epoch {epoch:2}: loss {total / len(X):.4f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>epoch  1: loss 0.6274\nepoch  5: loss 0.3053\nepoch 10: loss 0.1541\nepoch 30: loss 0.0647</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>(X[:, 0] * X[:, 1] &gt; 0).long()</code> gives the class 1 when the two numbers have the same sign, and 0 if not.</li><li>For each batch: reset the gradients, calculate the loss, go back, change the weights.</li><li><code>loss.item() * len(y_batch)</code> gives the total loss of the batch, so we can calculate the mean at the end.</li><li>The loss goes from 0.63 to 0.06: the network learns.</li></ul><h3>train() and eval()</h3><ul><li><code>model.train()</code>: the dropout works. Call it before the training.</li><li><code>model.eval()</code>: the dropout is off. Call it before you measure or predict.</li></ul><p><code>eval()</code> does not turn off the gradients. For this, add <code>with torch.no_grad():</code>. Use both.</p><h3>When it does not learn</h3><ol><li>Try to learn <strong>one</strong> small batch by heart. If the loss does not go near 0, there is a bug.</li><li>Is the first loss near log(number of classes)?</li><li>Is <code>zero_grad</code> there? Is there a softmax in the model that should not be there?</li><li>Try learning rates 10 times bigger and 10 times smaller.</li></ol><h3>When do you use it?</h3><p>In every project with PyTorch. For houses, leaves or text, the five lines do not change. Only the data, the model and the loss function change.</p><p>Some libraries hide the loop behind one function. This is comfortable, but when the result is strange, you must know what is inside. So write it by hand first.</p>"
}
],
"begin": "import torch\nfrom torch import nn\n\ntorch.manual_seed(1)\nX, y = torch.randn(8, 4), torch.randint(0, 2, (8,))\n\n# write your code here\n",
"solved": [
{
"h": "<p>Test number 1 of the list: check that a model can learn 8 examples by heart, even with random labels.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Take 8 examples</strong> with random labels. There is nothing real to learn.</li><li><strong>Train a lot</strong> on the same 8 examples, always the same batch.</li><li><strong>The loss must go near 0.</strong> If it does, the forward, the loss, the gradients and the updates all work.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\n\n# the same random numbers each time\ntorch.manual_seed(1)\n# 8 examples with random answers\nX, y = torch.randn(8, 4), torch.randint(0, 2, (8,))\n# a small network, big enough for 8 examples\nmodel = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Linear(32, 2))\n# it will change the weights\noptimizer = torch.optim.Adam(model.parameters(), lr=0.01)\n# many steps on the same 8 examples\nfor step in range(201):\n    # 1. forget the old gradients\n    optimizer.zero_grad()\n    # 2. guess, and measure the error\n    loss = nn.CrossEntropyLoss()(model(X), y)\n    # 3. calculate the gradients\n    loss.backward()\n    # 4. change the weights\n    optimizer.step()\n    # only every 100 steps\n    if step % 100 == 0:\n        # the loss must go almost to 0, else there is a bug\n        print(step, round(loss.item(), 5))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>0 0.65606\n100 0.00833\n200 0.00196</pre></div></div>"
}
],
"starter": "import torch\nfrom torch import nn\nfrom torch.utils.data import DataLoader, TensorDataset\n\ndef train(model, loader, epochs, rate=0.01):\n    pass\n\ndef accuracy(model, X, y):\n    pass\n\n\ntorch.manual_seed(0)\nX = torch.randn(200, 2)\ny = (X[:, 0] + X[:, 1] > 0).long()\nloader = DataLoader(TensorDataset(X, y), batch_size=20, shuffle=True)\nmodel = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 2))\nprint(train(model, loader, 5))\nprint(accuracy(model, X, y))\n",
"tests": "import torch\nfrom torch import nn\nfrom torch.utils.data import DataLoader, TensorDataset\ntorch.manual_seed(3)\nX = torch.randn(300, 2); y = (X[:, 0] * X[:, 1] > 0).long()\nloader = DataLoader(TensorDataset(X, y), batch_size=30, shuffle=True)\nseen = []\nclass Spy(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.net = nn.Sequential(nn.Linear(2, 24), nn.ReLU(), nn.Dropout(.1), nn.Linear(24, 2))\n    def forward(self, x):\n        seen.append((self.training, torch.is_grad_enabled()))\n        return self.net(x)\nm = Spy(); m.eval()\nr = train(m, loader, 40, .02)\nassert r is not None, \"train returns nothing yet.\"\nassert len(r) == 40, f\"Return one loss for each epoch: 40 numbers. You have {len(r)}.\"\nassert all(isinstance(v, float) for v in r), \"The losses should be Python floats. Use loss.item().\"\nassert len(seen) == 400, f\"40 epochs with 10 batches make 400 steps, but the model was called {len(seen)} times.\"\nassert seen[0][0], \"Call model.train() before the training.\"\nassert .4 < r[0] < 1.2, f\"The first loss should be near 0.7, but it is {r[0]:.3f}. Return the MEAN loss, not the sum.\"\nassert r[-1] < .25, f\"The last loss should be small, but it is {r[-1]:.3f}. Check zero_grad, backward and step.\"\nseen.clear()\na = accuracy(m, X, y)\nassert a is not None, \"accuracy returns nothing yet.\"\nassert isinstance(a, float), \"accuracy should return a Python float. Use .item().\"\nassert seen and not seen[0][0], \"Call model.eval() before you measure the accuracy.\"\nassert not seen[0][1], \"Use torch.no_grad() in accuracy.\"\nassert .9 < a <= 1, f\"The accuracy should be more than 0.9, but it is {a:.2f}.\"\nassert abs(accuracy(m, X, 1 - y) - (1 - a)) < 1e-6, \"accuracy does not compare with y correctly.\"\n",
"practice": [
{
"h": "<ol><li><code>train(model, loader, epochs, rate)</code> trains with Adam and cross-entropy. It returns a list with the mean loss of each epoch (Python floats).</li><li><code>accuracy(model, X, y)</code> returns the accuracy as a Python float. Use the evaluation mode, and no gradients.</li></ol>"
}
],
"hints": [
"Create the optimizer and the loss function one time, before the loops.",
"For the mean: add <code>loss.item()</code> in each batch, then divide by <code>len(loader)</code>.",
"<code>(model(X).argmax(dim=1) == y).float().mean().item()</code>."
],
"quiz": [
{
"q": "What comes just after <code>loss.backward()</code>?",
"right": "<code>optimizer.step()</code>",
"wrong": [
"<code>optimizer.zero_grad()</code>",
"<code>model(X)</code>"
],
"see": 1,
"why": "backward computes the gradients, and step changes the weights."
},
{
"q": "What does <code>model.eval()</code> do?",
"right": "it turns the dropout off",
"wrong": [
"it computes the accuracy",
"it turns the gradients off"
],
"see": 3,
"why": "For the gradients, add <code>torch.no_grad()</code>."
},
{
"q": "Your network does not learn. What is a good first test?",
"right": "try to learn one small batch by heart",
"wrong": [
"add 10 layers",
"train for one day"
],
"see": 4,
"why": "If the loss does not go near 0, there is a bug."
}
],
"summary": [
{
"h": "<p>The training in PyTorch is always the same five lines. Learn their order by heart.</p><h3>What to remember</h3><ul><li><code>optimizer.zero_grad()</code>, <code>scores = model(x)</code>, <code>loss = loss_fn(scores, y)</code>, <code>loss.backward()</code>, <code>optimizer.step()</code>.</li><li><code>model.train()</code> before the training. <code>model.eval()</code> and <code>torch.no_grad()</code> before the validation.</li><li>If nothing works, try to learn one small batch by heart. If it fails, there is a bug.</li></ul>"
}
]
},
"multilayer-perceptron::PyTorch::Saving and loading a model": {
"level": 2,
"overview": [
{
"h": "<p>The training can take hours, so save the result. In PyTorch you save the <strong>state_dict</strong>: a dictionary with the name and the values of each weight.</p><p>The file does not contain the code of the model. To load it, first build the same model, then put the weights in it.</p>"
}
],
"course": [
{
"h": "<h3>Save and load</h3><p><strong>Example: save a model, then load it</strong></p>"
},
{
"c": "import torch\nfrom torch import nn\n\ndef build():\n    return nn.Sequential(nn.Linear(4, 8), nn.ReLU(), nn.Linear(8, 2))\n\nmodel = build()\nprint(list(model.state_dict()))\ntorch.save(model.state_dict(), \"model.pth\")\n\ncopy = build()\ncopy.load_state_dict(torch.load(\"model.pth\"))\ncopy.eval()\nx = torch.randn(3, 4)\nprint(torch.equal(model(x), copy(x)))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[&#x27;0.weight&#x27;, &#x27;0.bias&#x27;, &#x27;2.weight&#x27;, &#x27;2.bias&#x27;]\nTrue</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>state_dict()</code> is a dict with all the weights. Layer 1 is ReLU: it has no weights, so it is not in the list.</li><li><code>build()</code> creates a new network with other random weights. <code>load_state_dict</code> replaces them.</li><li>The two networks give the same answers, so <code>torch.equal</code> says True.</li></ul><p>Do not forget <code>eval()</code> before you predict.</p><h3>The weights are not enough</h3><p>To predict from a new file, you need more than the weights:</p><ul><li>the <strong>sizes</strong> of the layers, to build the same model</li><li>the <strong>mean</strong> and the <strong>std</strong> of the training data</li><li>the names of the classes</li></ul><p>Put everything in one dictionary. This is called a <strong>checkpoint</strong>.</p><h3>Continue a training later</h3><p>Save also <code>optimizer.state_dict()</code> and the number of the epoch. Adam has its own memory (m and v). Without it, the training starts again with a jump.</p><h3>Be careful with files from other people</h3><p><code>torch.load</code> uses pickle, a Python format that can run hidden code. New versions of PyTorch load only simple values by default (<code>weights_only=True</code>). Do not turn off this protection for a file that you did not make.</p><h3>Between machines</h3><p>If you trained on a GPU and you load on a computer without one: <code>torch.load(path, map_location=&quot;cpu&quot;)</code>.</p>"
}
],
"begin": "import torch\nfrom torch import nn\n\ntorch.save(nn.Sequential(nn.Linear(4, 8)).state_dict(), \"small.pth\")\n\n# write a model with another size here, load the file, and read the error\n",
"solved": [
{
"h": "<p>You load a file and PyTorch says: \"size mismatch for 0.weight\". What happened?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Read the name:</strong> <code>0.weight</code> is the first layer.</li><li><strong>The weights in the file</strong> come from a model with other sizes.</li><li><strong>The solution:</strong> build the model with the same sizes as in the training. This is why we save the sizes too.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\n\n# save the weights of a network with 8 outputs\ntorch.save(nn.Sequential(nn.Linear(4, 8)).state_dict(), \"small.pth\")\n# build a network with 16 outputs\nmodel = nn.Sequential(nn.Linear(4, 16))\n# try this, it can fail\ntry:\n    # load the 8 into the 16\n    model.load_state_dict(torch.load(\"small.pth\"))\n# the shapes do not match\nexcept RuntimeError as e:\n    # read the message: it gives the two shapes\n    print(e)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Error(s) in loading state_dict for Sequential: size mismatch for 0.weight: the file has torch.Size([8, 4]), the model has torch.Size([16, 4]); size mismatch for 0.bias: the file has torch.Size([8]), the model has torch.Size([16])</pre></div></div>"
}
],
"starter": "import torch\nfrom torch import nn\n\ndef build(sizes):\n    layers = []\n    for n_in, n_out in zip(sizes, sizes[1:]):\n        layers += [nn.Linear(n_in, n_out), nn.ReLU(), nn.Dropout(0.2)]\n    return nn.Sequential(*layers[:-2])\n\ndef save_model(path, model, sizes, mean, std):\n    pass\n\ndef load_model(path):\n    pass\n\n\nmodel = build([4, 8, 2])\nsave_model(\"checkpoint.pth\", model, [4, 8, 2], [1.0, 2.0, 3.0, 4.0], [1.0, 1.0, 1.0, 1.0])\nprint(load_model(\"checkpoint.pth\"))\n",
"tests": "import torch, os\nif os.path.exists(\"t1.pth\"): os.remove(\"t1.pth\")\nm = build([3, 12, 7, 2]); mean, std = [1., 2., 3.], [.5, .25, 2.]\nsave_model(\"t1.pth\", m, [3, 12, 7, 2], mean, std)\nassert os.path.exists(\"t1.pth\"), \"save_model did not create the file. Use torch.save(..., path).\"\nsave_model(\"t2.pth\", build([4, 5, 2]), [4, 5, 2], [0.] * 4, [1.] * 4)\nr = load_model(\"t1.pth\")\nassert r is not None and len(r) == 3, \"load_model should return three things: model, mean, std.\"\nc, me, sd = r\nassert c is not m, \"Build a new model from the file.\"\nassert [tuple(p.shape) for p in c.parameters()] == [tuple(p.shape) for p in m.parameters()], \"The sizes are not the same. Save the sizes in the file and use them in build.\"\nassert list(me) == mean and list(sd) == std, \"The mean and the std are not the ones that I saved.\"\nx = torch.randn(20, 3)\nassert not c.training, \"The loaded model should be in evaluation mode: model.eval().\"\nm.eval()\nassert torch.equal(c(x), m(x)), \"The loaded model does not give the same answers. Did you use load_state_dict?\"\nassert [tuple(p.shape) for p in load_model(\"t2.pth\")[0].parameters()][0] == (5, 4), \"load_model should use the sizes of the file that it receives.\"\n",
"practice": [
{
"h": "<p><code>build(sizes)</code> is given.</p><ol><li><code>save_model(path, model, sizes, mean, std)</code> saves everything in <strong>one</strong> file. <code>mean</code> and <code>std</code> are lists of floats.</li><li><code>load_model(path)</code> returns <code>(model, mean, std)</code>. The model is ready to predict: same weights, in evaluation mode. It must work in a new program that knows only the file and <code>build</code>.</li></ol>"
}
],
"hints": [
"<code>torch.save({&quot;sizes&quot;: sizes, &quot;mean&quot;: mean, &quot;std&quot;: std, &quot;weights&quot;: model.state_dict()}, path)</code>.",
"In <code>load_model</code>: load the dictionary, build the model with its sizes, then <code>load_state_dict</code>.",
"<code>model.eval()</code> before the return."
],
"quiz": [
{
"q": "What is in the <code>state_dict</code>?",
"right": "the name and the values of each weight",
"wrong": [
"the code of the model",
"the training data"
],
"see": 0,
"why": "So you must first build the same model, and then load the weights."
},
{
"q": "What do you need, besides the weights, to predict later?",
"right": "the sizes, the mean and the std",
"wrong": [
"the training loss",
"the batch size"
],
"see": 1,
"why": "Put everything in one checkpoint."
},
{
"q": "Why must you be careful with a model file from another person?",
"right": "it can run hidden code",
"wrong": [
"it is always too big",
"it works only on a GPU"
],
"see": 3,
"why": "<code>torch.load</code> uses pickle. Keep <code>weights_only=True</code>."
}
],
"summary": [
{
"h": "<p>Save the <code>state_dict</code>: the name and the values of each weight. The code of the model is not in the file.</p><h3>What to remember</h3><ul><li>To load: build the same model first, then put the weights in it.</li><li>Save also the sizes, the mean and the std.</li><li>A model file of an unknown person can run code. Keep <code>weights_only=True</code>.</li></ul>"
}
]
},
"multilayer-perceptron::PyTorch::Training on a GPU": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>GPU</strong> does thousands of small calculations at the same time. Matrix products are exactly this, so big networks train 10 to 100 times faster.</p><p>In PyTorch you change only a few lines: choose the <strong>device</strong>, then move the model and each batch to it.</p>"
}
],
"course": [
{
"h": "<h3>Choose the device</h3><div class=\"scroll\"><table><tr><th>Device</th><th>Machine</th></tr><tr><td><code>&quot;cuda&quot;</code></td><td>NVIDIA graphics card, or Google Colab</td></tr><tr><td><code>&quot;mps&quot;</code></td><td>Mac with an Apple chip</td></tr><tr><td><code>&quot;cpu&quot;</code></td><td>every computer</td></tr></table></div><p><strong>Example: is there a GPU?</strong></p>"
},
{
"c": "import torch\n\nprint(\"cuda:\", torch.cuda.is_available())\nprint(\"mps: \", torch.backends.mps.is_available())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>cuda: False\nmps:  False</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>cuda</code> is for NVIDIA cards, and <code>mps</code> is for a Mac with an Apple chip.</li><li>False means that PyTorch will use the normal processor.</li></ul><p>A web page has no access to your GPU, so both are <code>False</code> here. Try these two lines on your computer.</p><h3>Move the model and the data</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>device = &quot;cuda&quot; if torch.cuda.is_available() else &quot;cpu&quot;\nmodel = model.to(device)\n\nfor X, y in loader:\n    X, y = X.to(device), y.to(device)\n    ...</pre></div></div>"
},
{
"h": "<h3>The famous error</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>RuntimeError: Expected all tensors to be on the same device,\nbut found at least two devices, cuda:0 and cpu!</pre></div></div>"
},
{
"h": "<p>You moved the model but not the batch, or the opposite. Also: <code>x.to(device)</code> does <strong>not</strong> change x. It returns a new tensor, so write <code>x = x.to(device)</code>.</p><h3>Go back to the CPU</h3><p>NumPy and Matplotlib work only on the CPU: <code>scores.detach().cpu().numpy()</code>.</p><h3>Is it always faster?</h3><p>No. To send data to the GPU takes time. For your small multilayer perceptron, the CPU is often faster. For the images of the next project, a GPU makes a big difference.</p><h3>No GPU?</h3><p>Google Colab gives a free one, with a time limit: menu Runtime, then \"Change runtime type\". Save your models, because the machine is erased at the end.</p><h3>Out of memory</h3><p>The message <code>CUDA out of memory</code> means that the batch does not fit. Make the batch smaller: 64, then 32, then 16.</p>"
}
],
"begin": "import torch\nfrom torch import nn\n\ndevice = \"cuda\" if torch.cuda.is_available() else \"cpu\"\nmodel = nn.Linear(4, 2)\nloss_function = nn.CrossEntropyLoss()\nloader = [(torch.randn(8, 4), torch.randint(0, 2, (8,)))]\nlosses = []\n\n# write the repaired loop here\n",
"solved": [
{
"h": "<p>Find the three mistakes:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>model.to(&quot;cuda&quot;)\nfor X, y in loader:\n    X.to(&quot;cuda&quot;)\n    loss = loss_function(model(X), y)\n    losses.append(loss)</pre></div></div>"
}
],
"plan": [
{
"h": "<ol><li><strong><code>X.to(&quot;cuda&quot;)</code></strong> gives a new tensor and nobody keeps it. Write <code>X = X.to(&quot;cuda&quot;)</code>.</li><li><strong>y stays on the CPU.</strong> Move it too.</li><li><strong><code>losses.append(loss)</code></strong> keeps every graph in the memory of the GPU. Write <code>loss.item()</code>.</li><li><strong>Note:</strong> for a model, <code>model.to(...)</code> changes the model itself, so this line is fine.</li></ol>"
}
],
"solution": [
{
"c": "# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\n\n# use the GPU if there is one\ndevice = \"cuda\" if torch.cuda.is_available() else \"cpu\"\n# the model goes to the device\nmodel = nn.Linear(4, 2).to(device)\n# the losses go here\nlosses = []\n# one batch, for the test\nfor X, y in [(torch.randn(8, 4), torch.randint(0, 2, (8,)))]:\n    # repair 1: .to() returns a new tensor, so keep it. Repair 2: y must go too\n    X, y = X.to(device), y.to(device)\n    # the same as before\n    loss = nn.CrossEntropyLoss()(model(X), y)\n    # repair 3: .item() keeps only the number, not the full graph in memory\n    losses.append(loss.item())\n# check the result\nprint(\"device:\", device, \"| losses kept as\", type(losses[0]).__name__)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>device: cpu | losses kept as float</pre></div></div>"
}
],
"starter": "import torch\n\ndef pick_device():\n    pass\n\ndef move(batch, device):\n    pass\n\n\nprint(pick_device())\nprint(move([torch.ones(2), {\"name\": \"leaf\", \"x\": torch.zeros(1)}], \"cpu\"))\n",
"tests": "import torch\nc, m = torch.cuda.is_available, torch.backends.mps.is_available\ndef ask(a, b):\n    torch.cuda.is_available = lambda: a; torch.backends.mps.is_available = lambda: b\n    try: return pick_device()\n    finally: torch.cuda.is_available, torch.backends.mps.is_available = c, m\nassert ask(False, False) is not None, \"pick_device returns nothing yet.\"\nassert str(ask(False, False)) == \"cpu\", \"With no GPU, the answer is cpu.\"\nassert str(ask(True, False)) == \"cuda\", \"With an NVIDIA card, the answer is cuda.\"\nassert str(ask(False, True)) == \"mps\", \"On a Mac with an Apple chip, the answer is mps.\"\nassert str(ask(True, True)) == \"cuda\", \"If both are available, choose cuda.\"\nclass Fake(torch.Tensor):\n    def __init__(self, name, where=\"cpu\"):\n        self._set(torch.zeros(1)._a); self.name, self.where = name, where\n    def to(self, device, **k): return Fake(self.name, str(device))\na, b = Fake(\"a\"), Fake(\"b\")\nr = move(a, \"cuda\")\nassert r is not None, \"move returns nothing yet.\"\nassert r.where == \"cuda\", \"A tensor should be moved with .to(device). Return the result.\"\nr = move([a, b], \"cuda\")\nassert type(r) is list and [q.where for q in r] == [\"cuda\"] * 2, \"For a list, move each element and return a list.\"\nr = move((a, b), \"cuda\")\nassert type(r) is tuple and [q.where for q in r] == [\"cuda\"] * 2, \"For a tuple, return a tuple.\"\nr = move({\"x\": a, \"more\": [b, {\"y\": a}], \"name\": \"leaf\", \"n\": 3}, \"cuda\")\nassert type(r) is dict and set(r) == {\"x\", \"more\", \"name\", \"n\"}, \"For a dict, return a dict with the same keys.\"\nassert r[\"x\"].where == \"cuda\" and r[\"more\"][0].where == \"cuda\" and r[\"more\"][1][\"y\"].where == \"cuda\", \"A list can contain a dict, and a dict can contain a list. Call move again for each element.\"\nassert r[\"name\"] == \"leaf\" and r[\"n\"] == 3, \"A text or a number does not change.\"\nassert a.where == \"cpu\", \"Do not change the batch that you receive.\"\n",
"practice": [
{
"h": "<ol><li><code>pick_device()</code> returns <code>&quot;cuda&quot;</code> if it is available, else <code>&quot;mps&quot;</code> if it is available, else <code>&quot;cpu&quot;</code>.</li><li><code>move(batch, device)</code> moves a full batch. A batch can be a tensor, or a list, a tuple or a dict that contains batches. Return the same kind of object. Other values, such as a text, do not change.</li></ol><p>The checks use false GPUs, so you can test your code without one.</p>"
}
],
"hints": [
"<code>isinstance(batch, torch.Tensor)</code>, then <code>isinstance(batch, dict)</code>, then list, then tuple.",
"The function calls itself: <code>[move(b, device) for b in batch]</code>.",
"At the end: <code>return batch</code>, for everything else."
],
"real": [
{
"h": "<p><strong>In this page:</strong> no GPU at all. Everything runs on your processor. <strong>No GPU in your computer?</strong> The networks of steps 3 and 4 also work on a processor. For bigger trainings, <strong>Google Colab</strong> and <strong>Kaggle</strong> lend you a GPU in a notebook, with a limit of time.</p><ol><li>On a Mac with an Apple chip, the name of the device is <code>mps</code>. This line chooses the best one that you have:</li></ol>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>import torch\n\nif torch.cuda.is_available(): device = &quot;cuda&quot;\nelif torch.backends.mps.is_available(): device = &quot;mps&quot;\nelse: device = &quot;cpu&quot;\nprint(device)</pre></div></div>"
},
{
"h": "<ol start=\"2\"><li>Measure one epoch with <code>cpu</code>, then with your device. With a very small network, the processor is often faster: sending the data costs more than the calculation.</li><li>In Colab, save your model on your own disk. The computer of the notebook is erased after the session.</li></ol>"
}
],
"quiz": [
{
"q": "What must be on the GPU?",
"right": "the model and each batch",
"wrong": [
"only the model",
"only the data"
],
"see": 1,
"why": "If one of them is missing, you get the error \"same device\"."
},
{
"q": "Why is <code>x.to(device)</code> alone on a line useless?",
"right": "it returns a new tensor, and x does not change",
"wrong": [
"it works only for models",
"it deletes x"
],
"see": 2,
"why": "Write <code>x = x.to(device)</code>."
},
{
"q": "You see <code>CUDA out of memory</code>. What do you do first?",
"right": "use a smaller batch",
"wrong": [
"use a bigger batch",
"add a layer"
],
"see": 6,
"why": "Try 64, then 32, then 16."
}
],
"summary": [
{
"h": "<p>A GPU does thousands of small calculations at the same time. Choose the device, then move the model and each batch to it.</p><h3>What to remember</h3><ul><li>The model and the data must be on the <strong>same device</strong>.</li><li><code>x = x.to(device)</code>: you must keep the result.</li><li><code>CUDA out of memory</code>: make the batch smaller.</li></ul>"
}
]
},
"multilayer-perceptron::build::Split the dataset into training and validation": {
"level": 2,
"overview": [
{
"h": "<p>First program of the project: read the dataset and cut it into two files, one for the training and one for the validation.</p><p>These pages use <code>tumors.csv</code>, 300 invented tumors with 4 features. Your real dataset has more features and other values, so the exploration and the tuning are still your work.</p>"
}
],
"course": [
{
"h": "<h3>Look at the data first</h3><p><strong>Example: first look at the tumors</strong></p>"
},
{
"c": "import pandas as pd\n\ndf = pd.read_csv(\"tumors.csv\")\nprint(df.head())\nprint(df[\"diagnosis\"].value_counts())\nprint(df.describe().round(2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>     id diagnosis  radius  texture    edge  spots\n0  1000         B   13.23    21.05  0.0955   7.37\n1  1001         B   13.36    23.45  0.1085  10.07\n2  1002         B   15.18    19.74  0.0667   9.71\n3  1003         B   15.50    12.23  0.0651   6.22\n4  1004         B   14.92    18.82  0.1104   6.72\ndiagnosis\nB    184\nM    116\nName: count, dtype: int64\n            id  radius  texture    edge   spots\ncount   300.00  300.00   300.00  300.00  300.00\nmean   1149.50   14.31    19.08    0.10    7.87\nstd      86.75    2.97     4.07    0.02    2.12\nmin    1000.00    6.38     8.27    0.05    1.11\n25%    1074.75   12.28    16.56    0.09    6.52\n50%    1149.50   14.52    19.10    0.10    8.02\n75%    1224.25   16.29    21.72    0.11    9.26\nmax    1299.00   21.89    30.18    0.15   12.79</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>head()</code> shows 5 rows: an id, the diagnosis and 4 features.</li><li>There are 184 B and 116 M, so the two classes are not equal.</li><li><code>describe()</code> shows the scale of each column.</li></ul><p>Three observations: the scales are very different (radius and edge), the classes are not equal, and the id is not a feature.</p><h3>The real file is different</h3><ul><li>It has <strong>no line with the names</strong> of the columns. Read the description of the dataset to know them.</li><li>Column 1 is the id, column 2 is the diagnosis (M or B), then come the 30 features.</li><li>Explore it as you did in dslr: histograms, correlations, copies.</li></ul><p>Read your subject for the exact rules: the names of the programs, the options, the files.</p><h3>Keep the same proportion</h3><p>If 39% of the tumors are malignant, each part should have about 39%. This is the <strong>stratified</strong> split of dslr: cut each class separately.</p><h3>Fix the seed</h3><p>With a seed, the split is always the same. Then you can compare two networks honestly.</p><h3>Do not standardize here</h3><p>The mean and the std come from the training part only, and you compute them in the training program. So write the original values in the two files.</p>"
}
],
"begin": "import numpy as np\n\nrng = np.random.default_rng(0)\nreal_quality = 0.95\n\n# write your code here\n",
"solved": [
{
"h": "<p>Why is it a problem if the split changes every time you start the program?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>You change the network,</strong> and the validation accuracy goes from 0.95 to 0.97.</li><li><strong>Is the network better?</strong> Or was the second validation part easier? You cannot know.</li><li><strong>With 60 examples,</strong> one example is 1.7%. Luck alone can move the score by several points.</li><li><strong>So</strong> fix the seed for the comparison. At the end, try some other seeds to see how stable your result is.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# the network is really right in 95% of the cases\nreal_quality = 0.95\n# 8 different validation parts of 60 examples\nscores = [(rng.random(60) < real_quality).mean() for _ in range(8)]\n# the network did not change\nprint(\"same network, 8 different validation parts:\")\n# but the score changes, only by luck\nprint(np.round(scores, 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>same network, 8 different validation parts:\n[0.967 0.9   0.917 0.933 0.917 0.967 0.917 0.983]</pre></div></div>"
}
],
"starter": "import csv\nimport random\n\ndef split_file(path, train_path, val_path, part=0.2, seed=0):\n    pass\n\n\nsplit_file(\"tumors.csv\", \"train.csv\", \"validation.csv\")\n",
"tests": "import csv, os\nfor f in (\"a.csv\", \"b.csv\", \"c.csv\", \"d.csv\"):\n    if os.path.exists(f): os.remove(f)\nsplit_file(\"tumors.csv\", \"a.csv\", \"b.csv\", .2, 0)\nassert os.path.exists(\"a.csv\") and os.path.exists(\"b.csv\"), \"The two files do not exist yet.\"\nrd = lambda p: list(csv.reader(open(p, newline=\"\")))\nfull, a, b = rd(\"tumors.csv\"), rd(\"a.csv\"), rd(\"b.csv\")\nassert a and b and a[0] == full[0] and b[0] == full[0], \"Write the line with the names at the top of the two files.\"\nA, B = a[1:], b[1:]\nassert all(len(r) == 6 for r in A + B), \"Some lines do not have 6 values. On Windows, open the files with newline=''.\"\nassert len(A) + len(B) == 300, f\"The two files should contain 300 examples together, but they contain {len(A) + len(B)}.\"\nassert sorted(A + B) == sorted(full[1:]), \"Each example must be in exactly one file, with the same texts as in the original.\"\nm = sum(r[1] == \"M\" for r in full[1:]); vm = sum(r[1] == \"M\" for r in B)\nassert vm == int(m * .2) and len(B) - vm == int((300 - m) * .2), f\"The validation should have {int(m * .2)} M and {int((300 - m) * .2)} B, but it has {vm} and {len(B) - vm}. Cut each class separately.\"\nfor n, P in ((\"training\", A), (\"validation\", B)):\n    l = [r[1] for r in P]\n    assert l != sorted(l) and l != sorted(l, reverse=True), f\"In the {n} file, all the examples of one class come first. Shuffle again at the end.\"\nsplit_file(\"tumors.csv\", \"c.csv\", \"d.csv\", .2, 0)\nassert rd(\"d.csv\") == b and rd(\"c.csv\") == a, \"The same seed must give the same files.\"\nsplit_file(\"tumors.csv\", \"c.csv\", \"d.csv\", .2, 1)\nassert sorted(rd(\"d.csv\")) != sorted(b), \"Another seed must give another split.\"\nsplit_file(\"tumors.csv\", \"c.csv\", \"d.csv\", .5, 1)\nassert len(rd(\"d.csv\")) - 1 == m // 2 + (300 - m) // 2, \"Use the value of part.\"\n",
"practice": [
{
"h": "<p>Write <code>split_file(path, train_path, val_path, part=0.2, seed=0)</code>:</p><ul><li>read the CSV at <code>path</code>. Its first line contains the names: write this line in both new files.</li><li>the column <code>diagnosis</code> is the class. For <strong>each class</strong>, put <code>int(n * part)</code> examples in the validation.</li><li>shuffle with the seed, and mix the classes in the two files too: not all the M first</li><li>do not change the texts of the values</li></ul>"
}
],
"hints": [
"<code>rng = random.Random(seed)</code>, then <code>rng.shuffle(a_list)</code>.",
"Make a dict: class → list of rows. Shuffle each list, then cut it at <code>int(len(rows) * part)</code>.",
"Shuffle the two final lists before you write them."
],
"quiz": [
{
"q": "39% of the tumors are malignant. How many should be malignant in the validation part?",
"right": "about 39%",
"wrong": [
"50%",
"all of them"
],
"see": 2,
"why": "This is a stratified split: cut each class separately."
},
{
"q": "Why do you fix the seed?",
"right": "to compare two networks on the same split",
"wrong": [
"to get a better score",
"to hide the data"
],
"see": 3,
"why": "The split is then always the same."
},
{
"q": "Which values do you write in the two files?",
"right": "the original ones",
"wrong": [
"the standardized ones",
"only the mean"
],
"see": 4,
"why": "The mean and the std are computed later, on the training part only."
}
],
"summary": [
{
"h": "<p>Cut the data one time, into two files, and never mix them again.</p><h3>What to remember</h3><ul><li>Stratified split: cut each class separately, so the two parts have the same mix.</li><li>Fix the seed, to compare networks on the same split.</li><li>Save the original values. The mean and the std come later, from the training part only.</li></ul>"
}
]
},
"multilayer-perceptron::build::Write feedforward and backpropagation": {
"level": 3,
"overview": [
{
"h": "<p>Now the heart of the project: a network with <strong>any number of layers</strong>, that you write only with NumPy.</p><p>You already have all the pieces from the lessons. Here you put them in one class.</p>"
}
],
"course": [
{
"h": "<h3>Two methods</h3><ul><li><code>forward(X)</code>: from the features to the probabilities. Keep the output of each layer in <code>self</code>.</li><li><code>backward(y)</code>: from the error back to the first layer. Keep the gradient of each W and b.</li></ul>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>forward:   A[0] = X,  then for each layer:  Z = A[i] @ W[i] + b[i],  A[i+1] = relu(Z) or softmax(Z)\nbackward:  G = (P - Y) / n,  then for i from the last layer to 0:\n               dW[i] = A[i].T @ G\n               db[i] = G.sum(axis=0)\n               if i &gt; 0:  G = (G @ W[i].T) * (A[i] &gt; 0)</pre></div></div>"
},
{
"h": "<p>With ReLU, <code>A[i] &gt; 0</code> is the same as <code>Z &gt; 0</code>, so you do not need to keep Z.</p><h3>Why \"any number of layers\"?</h3><p>Because the user of your program chooses the sizes. A list and a loop are shorter than W1, W2, W3, and there are fewer mistakes.</p><h3>Work in small steps</h3><ol><li>Write <code>forward</code>, and check the shapes and the sum of the probabilities.</li><li>Write <code>backward</code>, and check the shapes.</li><li>Do the <strong>gradient check</strong>. Do not start the training before it is good.</li></ol><h3>Forbidden and allowed</h3><p>Your subject says which libraries you can use. The rule in general: NumPy for the matrices is fine, but a library that contains neural networks is not.</p>"
}
],
"begin": "import numpy as np\n\nw = np.array([1.0, -2.0, 3.0])\n\ndef check_gradients(loss, arrays, gradients, h=1e-5):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(\"right gradient:\", check_gradients(lambda: (w ** 2).sum(), [w], [2 * w]))\nprint(\"wrong gradient:\", check_gradients(lambda: (w ** 2).sum(), [w], [3 * w]))\n",
"solved": [
{
"h": "<p>Write a tool that checks the gradients of <strong>any</strong> network, as long as you give it a loss function and a list of arrays.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Do not touch the inside of the network.</strong> The tool receives <code>loss()</code>, a function without parameters, and the arrays.</li><li><strong>For each value of each array:</strong> move it a little up, then a little down, measure, and put it back.</li><li><strong>Compare</strong> with a relative error: the difference divided by the size. Below 1e-6 is excellent. Above 1e-3 there is a bug.</li><li><strong>Test the tool</strong> on something simple, where you know the slope.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# loss is a function, arrays are the weights, gradients are your results\ndef check_gradients(loss, arrays, gradients, h=1e-5):\n    # the worst error so far\n    worst = 0\n    # each array with its gradient\n    for array, gradient in zip(arrays, gradients):\n        # each place in the array\n        for i in np.ndindex(array.shape):\n            # remember the value\n            keep = array[i]\n            # a little bigger\n            array[i] = keep + h\n            # the loss there\n            up = loss()\n            # a little smaller\n            array[i] = keep - h\n            # the loss there\n            down = loss()\n            # put the old value back\n            array[i] = keep\n            # the real slope\n            real = (up - down) / (2 * h)\n            # the difference, compared with the size of the numbers\n            worst = max(worst, abs(real - gradient[i]) / max(1e-8, abs(real) + abs(gradient[i])))\n    # almost 0 is good\n    return worst\n\n# three weights for the test\nw = np.array([1.0, -2.0, 3.0])\n# the derivative of w² is 2w\nprint(\"right gradient:\", check_gradients(lambda: (w ** 2).sum(), [w], [2 * w]))\n# 3w is wrong, and the tool sees it\nprint(\"wrong gradient:\", check_gradients(lambda: (w ** 2).sum(), [w], [3 * w]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>right gradient: 2.548006250370796e-11\nwrong gradient: 0.19999999999685547</pre></div></div>"
}
],
"starter": "import numpy as np\n\nclass Network:\n    def __init__(self, sizes, seed=0):\n        pass\n\n    def forward(self, X):\n        pass\n\n    def backward(self, y):\n        pass\n\n\nnet = Network([4, 8, 8, 2])\nX = np.random.default_rng(0).normal(size=(5, 4))\nprint(net.forward(X))\n",
"tests": "import numpy as np\nn = Network([4, 6, 5, 3], 1)\nassert hasattr(n, \"W\") and hasattr(n, \"b\"), \"Create self.W and self.b in __init__.\"\nassert [w.shape for w in n.W] == [(4, 6), (6, 5), (5, 3)], f\"The shapes of W should be (4, 6), (6, 5), (5, 3). You have {[np.shape(w) for w in n.W]}.\"\nassert [v.shape for v in n.b] == [(6,), (5,), (3,)] and all((v == 0).all() for v in n.b), \"Each b is an array of zeros, with one value per neuron.\"\nassert abs(Network([400, 300, 2]).W[0].std() / np.sqrt(2 / 400) - 1) < .05, \"The std of the first weights should be sqrt(2 / inputs).\"\nrng = np.random.default_rng(5)\nX, y = rng.normal(size=(8, 4)), rng.integers(0, 3, 8)\nfor v in n.b: v += rng.normal(size=v.shape) * .3\nP = n.forward(X)\nassert P is not None, \"forward returns nothing yet.\"\nassert np.shape(P) == (8, 3), f\"forward should return the shape (8, 3), but it returns {np.shape(P)}.\"\nassert np.allclose(P.sum(1), 1), \"The probabilities of each row should have a sum of 1.\"\ndef scores(X):\n    A = X\n    for i in range(3): A = A @ n.W[i] + n.b[i]; A = np.maximum(0, A) if i < 2 else A\n    return A\ndef loss():\n    Z = scores(X); Z = Z - Z.max(1, keepdims=True)\n    return -(Z - np.log(np.exp(Z).sum(1, keepdims=True)))[np.arange(8), y].mean()\nZ = scores(X); e = np.exp(Z - Z.max(1, keepdims=True))\nassert np.allclose(P, e / e.sum(1, keepdims=True)), \"The probabilities are wrong. ReLU in the hidden layers only, then softmax on the last scores.\"\nassert np.isfinite(n.forward(X * 1e5)).all(), \"With big scores you get nan. Remove the maximum of each row before the exponential.\"\nn.forward(X)\nr = n.backward(y)\nassert r is not None and len(r) == 2, \"backward should return two lists: dW and db.\"\ndW, db = r\nassert len(dW) == 3 and len(db) == 3, \"There are 3 layers, so dW and db should have 3 arrays each.\"\nfor i in (2, 1, 0):\n    for name, arr, got in ((f\"db[{i}]\", n.b[i], db[i]), (f\"dW[{i}]\", n.W[i], dW[i])):\n        assert np.shape(got) == arr.shape, f\"{name} should have the shape {arr.shape}, but it has {np.shape(got)}. Is the order of the list right?\"\n        want = np.zeros_like(arr)\n        for k in np.ndindex(arr.shape):\n            o = arr[k]; arr[k] = o + 1e-6; a = loss(); arr[k] = o - 1e-6; b = loss(); arr[k] = o\n            want[k] = (a - b) / 2e-6\n        assert np.allclose(got, want, atol=1e-5), f\"{name} is not the real slope of the loss.\" + (\" Start with G = (P - Y) / n.\" if i == 2 else \" The layers after it are right, so look at the step back: (G @ W.T) * (A > 0).\")\none = Network([4, 2]); one.forward(X)\nassert one.backward(y % 2)[0][0].shape == (4, 2), \"The class should also work with only one layer.\"\n",
"practice": [
{
"h": "<p>Write the class <code>Network</code>:</p><ul><li><code>Network(sizes, seed=0)</code> creates <code>self.W</code> and <code>self.b</code>, two lists with one array per layer. Use the He size and biases of 0.</li><li><code>forward(X)</code> returns the probabilities: ReLU in the hidden layers, softmax at the end. It must work with big scores.</li><li><code>backward(y)</code> uses the values of the last <code>forward</code>. y contains the class numbers. It returns <code>(dW, db)</code>: two lists in the same order as <code>self.W</code> and <code>self.b</code>.</li></ul><p>Copy the tool of the exercise above to test your class.</p>"
}
],
"hints": [
"In <code>forward</code>: <code>self.A = [X]</code>, and add the output of each layer.",
"<code>for i in reversed(range(len(self.W)))</code> goes from the last layer to the first.",
"Make <code>dW = [None] * len(self.W)</code> first, then fill <code>dW[i]</code>. The order is then right."
],
"quiz": [
{
"q": "What must <code>forward</code> keep for <code>backward</code>?",
"right": "the output of each layer",
"wrong": [
"only the last output",
"the loss of each epoch"
],
"see": 0,
"why": "Each gradient of W needs the input of its layer."
},
{
"q": "Why do you use a list and a loop for the layers?",
"right": "the user chooses how many layers there are",
"wrong": [
"a loop is faster than NumPy",
"a list uses no memory"
],
"see": 1,
"why": "And there are fewer mistakes than with W1, W2, W3."
},
{
"q": "What do you do before you start the training?",
"right": "the gradient check",
"wrong": [
"the learning curves",
"the prediction program"
],
"see": 2,
"why": "If the gradients are wrong, the training teaches you nothing."
}
],
"summary": [
{
"h": "<p>Write one class that works with any number of layers: a list of weights, and a loop over it.</p><h3>What to remember</h3><ul><li><code>forward</code> keeps the output of each layer, and <code>backward</code> uses them in the other direction.</li><li>All the gradients first, then the update.</li><li>Do the gradient check before you train. It compares your gradients with very small changes of the weights.</li></ul>"
}
]
},
"multilayer-perceptron::build::Train with at least two hidden layers": {
"level": 2,
"overview": [
{
"h": "<p>You have the forward, the backward and the optimizers. Now write the training: many epochs, small batches, and the four numbers that you print after each epoch.</p>"
}
],
"course": [
{
"h": "<h3>What one epoch does</h3><ol><li>Shuffle, and cut into batches.</li><li>For each batch: forward, backward, update.</li><li>At the end, compute the loss and the accuracy on <strong>all</strong> the training data and on the validation data.</li><li>Print them, and save them for the curves.</li></ol><p><strong>Example 1: print one line for each epoch</strong></p>"
},
{
"c": "for epoch, (a, b) in enumerate([(0.6512, 0.6603), (0.4120, 0.4377), (0.2981, 0.3315)], 1):\n    print(f\"epoch {epoch:02d}/70 - loss: {a:.4f} - val_loss: {b:.4f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>epoch 01/70 - loss: 0.6512 - val_loss: 0.6603\nepoch 02/70 - loss: 0.4120 - val_loss: 0.4377\nepoch 03/70 - loss: 0.2981 - val_loss: 0.3315</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>enumerate(..., 1)</code> starts to count at 1.</li><li><code>:02d</code> writes the number with 2 places: 01, 02. <code>:.4f</code> keeps 4 numbers after the point.</li><li>The losses are invented here, only to show the format.</li></ul><h3>Prepare the features</h3><p>Standardize with the mean and the std of the <strong>training</strong> part. Without this, the feature \"radius\" (about 14) is far bigger than \"edge\" (about 0.1), and the training is very slow.</p><h3>First values to try</h3><div class=\"scroll\"><table><tr><th>Choice</th><th>Start with</th></tr><tr><td>Hidden layers</td><td>2 layers of 16 to 32</td></tr><tr><td>Activation</td><td>ReLU</td></tr><tr><td>Learning rate</td><td>0.05 with SGD, 0.005 with Adam</td></tr><tr><td>Batch</td><td>16 to 32</td></tr><tr><td>Epochs</td><td>50 to 100</td></tr></table></div><p>Change <strong>one</strong> thing at a time, and write the results in a table.</p><h3>Is a network useful here?</h3><p>Always compare with a simple model:</p><p><strong>Example 2: the score to beat</strong></p>"
},
{
"c": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\ndf = pd.read_csv(\"tumors.csv\")\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nprint(cross_val_score(model, df.iloc[:, 2:], df[\"diagnosis\"], cv=5).mean().round(3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>0.767</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>df.iloc[:, 2:]</code> takes all the rows, and the columns from position 2. So the id and the diagnosis are left out.</li><li><code>cv=5</code> gives 5 scores, and we take the mean: 0.767.</li><li>Your network should be better than this simple model.</li></ul><p>One straight boundary is not enough for this invented data, so your network has something to win. (scikit-learn is slow to load the first time. In your project, use it only to compare.)</p>"
}
],
"begin": "import numpy as np\n\nrng = np.random.default_rng(0)\nX = np.column_stack([rng.normal(14, 3, 100), rng.normal(0.1, 0.02, 100)])\ny = (X[:, 0] > 14).astype(float) * 10\n\n# write your code here\n",
"solved": [
{
"h": "<p>The training loss is <code>nan</code> after 3 epochs. Find the reason with a method, not by luck.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Are the features standardized?</strong> Print their mean and std.</li><li><strong>Is there a <code>nan</code> in the data?</strong> <code>np.isnan(X).any()</code>.</li><li><strong>Divide the learning rate by 10.</strong> If the <code>nan</code> disappears, the steps were too big.</li><li><strong>Is the log protected?</strong> <code>log(0)</code> is −inf. Use <code>np.clip</code>.</li><li><strong>Print the size of the gradients</strong> at each epoch. You will see the explosion before the <code>nan</code>.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# two features: one is near 14, the other near 0.1\nX = np.column_stack([rng.normal(14, 3, 100), rng.normal(0.1, 0.02, 100)])\n# what we want to guess\ny = (X[:, 0] > 14).astype(float) * 10\n\n# the same training on raw data, then on standardized data\nfor name, table in [(\"raw\", X), (\"standardized\", (X - X.mean(0)) / X.std(0))]:\n    # the weights start at 0\n    w = np.zeros(2)\n    # 200 steps\n    for _ in range(200):\n        # one step of gradient descent\n        w -= 0.05 * table.T @ (table @ w - y) / 100\n    # with raw data the numbers explode\n    print(f\"{name:13} weights: {w}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>raw           weights: [-5.17107179e+195 -3.45955036e+193]\nstandardized  weights: [ 4.11217836 -0.05905403]</pre></div></div>"
}
],
"starter": "import numpy as np\nimport pandas as pd\n\ndef train_network(X, y, X_val, y_val, epochs, seed=0):\n    pass\n\n\ndf = pd.read_csv(\"tumors.csv\")\nX = df[[\"radius\", \"texture\", \"edge\", \"spots\"]].to_numpy()\ny = (df[\"diagnosis\"] == \"M\").to_numpy().astype(int)\norder = np.random.default_rng(0).permutation(len(X))\ntrain, val = order[60:], order[:60]\nresult = train_network(X[train], y[train], X[val], y[val], epochs=20)\nif result:\n    print(result[1][\"val_accuracy\"][-1])\n",
"tests": "import numpy as np, pandas as pd, re\nassert not re.search(r\"sklearn|torch|tensorflow|keras\", code), \"Use your own network, without scikit-learn or PyTorch.\"\ndf = pd.read_csv(\"tumors.csv\")\nX = df[[\"radius\", \"texture\", \"edge\", \"spots\"]].to_numpy(); y = (df[\"diagnosis\"] == \"M\").to_numpy().astype(int)\no = np.random.default_rng(4).permutation(300); a, b = o[60:], o[:60]\nkeep = X.copy()\nr = train_network(X[a], y[a], X[b], y[b], epochs=100)\nassert r is not None and len(r) == 2, \"Return two things: predict and history.\"\npredict, h = r\nassert set(h) >= {\"loss\", \"val_loss\", \"accuracy\", \"val_accuracy\"}, f\"history needs the four lists loss, val_loss, accuracy and val_accuracy. You have {sorted(h)}.\"\nfor k in (\"loss\", \"val_loss\", \"accuracy\", \"val_accuracy\"): assert len(h[k]) == 100, f'history[\"{k}\"] should have 100 values, one per epoch. It has {len(h[k])}.'\nP = np.asarray(predict(X[b]))\nassert P.shape == (60, 2), f\"predict should return the shape (60, 2), but it returns {P.shape}.\"\nassert np.allclose(P.sum(1), 1), \"The two probabilities of each row should have a sum of 1.\"\nacc = (P.argmax(1) == y[b]).mean()\nassert abs(acc - h[\"val_accuracy\"][-1]) < .02, f\"predict gives an accuracy of {acc:.3f} on the validation, but history says {h['val_accuracy'][-1]:.3f}. Does predict standardize the raw features with the training mean?\"\nassert np.allclose(predict(X[b][:1]), P[:1], atol=1e-6), \"The answer for one tumor changes when it is alone. Do not compute a new mean and std in predict.\"\nassert h[\"loss\"][-1] < h[\"loss\"][0], \"The training loss did not go down.\"\nta = (np.asarray(predict(X[a])).argmax(1) == y[a]).mean()\nassert ta >= .92, f\"The training accuracy is only {ta:.2f}. Train more, or change the learning rate or the sizes.\"\nassert acc >= .93, f\"The validation accuracy is {acc:.2f}, and the goal is 0.93. Try other sizes, another learning rate, or a little regularization.\"\n",
"practice": [
{
"h": "<p>Write <code>train_network(X, y, X_val, y_val, epochs, seed=0)</code> with your own network. Use at least two hidden layers. No scikit-learn, no PyTorch.</p><ul><li>X and X_val contain <strong>raw</strong> features. y and y_val contain 0 and 1.</li><li>return <code>(predict, history)</code></li><li><code>predict(X)</code> receives raw features and returns the probabilities, with the shape (examples, 2)</li><li><code>history</code> is a dict with four lists, one value per epoch: <code>&quot;loss&quot;</code>, <code>&quot;val_loss&quot;</code>, <code>&quot;accuracy&quot;</code>, <code>&quot;val_accuracy&quot;</code></li></ul><p>The goal: at least 0.93 on the validation part, with 100 epochs. Paste your <code>Network</code> and your optimizer here.</p>"
}
],
"hints": [
"Compute <code>mean</code> and <code>std</code> from X at the start. Use them for X, X_val, and inside <code>predict</code>.",
"<code>predict</code> can be a function defined inside <code>train_network</code>: it remembers <code>mean</code>, <code>std</code> and the network.",
"<code>[4, 16, 16, 2]</code> with your Adam at 0.005 and batches of 32 is a good start.",
"For your optimizer, <code>net.W + net.b</code> is one list with all the arrays, and <code>dW + db</code> is the list of the gradients in the same order."
],
"quiz": [
{
"q": "When do you compute the two losses that you print?",
"right": "at the end of the epoch, on all the data",
"wrong": [
"after the first batch",
"only after the last epoch"
],
"see": 0,
"why": "For the training data and for the validation data."
},
{
"q": "You forget to standardize the features. What do you see?",
"right": "a very slow training",
"wrong": [
"a better network",
"no change"
],
"see": 1,
"why": "\"radius\" is far bigger than \"edge\", so one learning rate is not good for both."
},
{
"q": "Why do you compare with a logistic regression?",
"right": "to know if the network is useful",
"wrong": [
"because the subject forbids networks",
"to choose the seed"
],
"see": 3,
"why": "If a simple model is as good, you do not need a network."
}
],
"summary": [
{
"h": "<p>Each epoch: shuffle, go through the small batches, update, then measure on all the data.</p><h3>What to remember</h3><ul><li>Print four numbers: loss and accuracy, for the training and for the validation.</li><li>Standardize the features, or the training is very slow.</li><li>Compare with a logistic regression, to know if the network is useful.</li></ul>"
}
]
},
"multilayer-perceptron::build::Plot loss and accuracy curves": {
"level": 2,
"overview": [
{
"h": "<p>Two images at the end of the training: the loss and the accuracy. Each one has two lines, training and validation.</p><p>They are part of the project, and they are your best tool to decide what to change.</p>"
}
],
"course": [
{
"h": "<h3>One figure, two charts</h3><p><strong>Example: two charts in one figure</strong></p>"
},
{
"c": "import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(1, 2, figsize=(9, 3.5))\naxes[0].plot([1, 2, 3, 4], [0.7, 0.4, 0.3, 0.25], label=\"training\")\naxes[0].plot([1, 2, 3, 4], [0.7, 0.45, 0.38, 0.36], \"--\", label=\"validation\")\naxes[0].set_xlabel(\"Epoch\")\naxes[0].set_ylabel(\"Loss\")\naxes[0].legend()\naxes[1].plot([1, 2, 3, 4], [0.5, 0.8, 0.9, 0.92], label=\"training\")\naxes[1].set_xlabel(\"Epoch\")\naxes[1].set_ylabel(\"Accuracy\")\nfig.tight_layout()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/plot-loss-and-accuracy-curves-1.png\" width=\"978\" height=\"373\" alt=\"two charts in one figure\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>axes[0]</code> is the left chart, for the loss. <code>axes[1]</code> is the right one, for the accuracy.</li><li><code>&quot;--&quot;</code> draws a dashed line, so you can see the validation next to the training.</li><li>A good loss goes down, and a good accuracy goes up.</li></ul><h3>Make them easy to read</h3><ul><li>names on the axes, and a legend</li><li>the same color for \"training\" in the two charts</li><li>epochs start at 1, not at 0</li><li>mark the best epoch</li></ul><h3>Compare several trainings</h3><p>A good bonus: draw the validation loss of several networks on the same chart. Save each history in a file (JSON), with a name such as <code>adam_16x16.json</code>. Then a small program draws the files that you choose.</p><h3>Read before you change</h3><p>Use the table of the lesson \"Learning curves\". Say in one sentence what you see, then what you change.</p>"
}
],
"begin": "import matplotlib.pyplot as plt\nimport numpy as np\n\nrng = np.random.default_rng(0)\nloss = 0.6 * np.exp(-np.arange(80) / 20) + 0.1 + rng.normal(0, 0.04, 80)\n\n# write your code here\n",
"solved": [
{
"h": "<p>The line of the loss jumps a lot, and you do not see the direction. Make a smooth version without hiding the truth.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>A moving average:</strong> each point becomes a mix of the old average and the new value. You know this formula from Momentum.</li><li><strong>Draw both:</strong> the real line very light, the smooth line on top.</li><li><strong>Say it in the legend.</strong> A smooth line alone can hide a problem.</li></ol>"
}
],
"solution": [
{
"c": "# to draw charts\nimport matplotlib.pyplot as plt\n# NumPy, for the arrays\nimport numpy as np\n\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# a loss that goes down, with noise\nloss = 0.6 * np.exp(-np.arange(80) / 20) + 0.1 + rng.normal(0, 0.04, 80)\n# the first value stays the same\nsmooth = [loss[0]]\n# take the next values\nfor v in loss[1:]:\n    # 85% of the old smooth value, 15% of the new one\n    smooth.append(0.85 * smooth[-1] + 0.15 * v)\n# the real values stay visible, but light\nplt.plot(loss, color=\"tab:blue\", alpha=0.3, label=\"real values\")\n# the smooth line, dark\nplt.plot(smooth, color=\"tab:blue\", label=\"smooth (0.85)\")\n# names and legend\nplt.xlabel(\"Epoch\"); plt.ylabel(\"Loss\"); plt.legend()\n# show the chart\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/plot-loss-and-accuracy-curves-solution.png\" width=\"623\" height=\"475\" alt=\"Plot loss and accuracy curves\" loading=\"lazy\"></div></div>"
}
],
"starter": "import matplotlib.pyplot as plt\n\ndef plot_history(history):\n    pass\n\n\nhistory = {\n    \"loss\": [0.70, 0.45, 0.30, 0.20, 0.12, 0.08],\n    \"val_loss\": [0.71, 0.50, 0.38, 0.35, 0.37, 0.42],\n    \"accuracy\": [0.55, 0.80, 0.88, 0.93, 0.97, 0.99],\n    \"val_accuracy\": [0.52, 0.76, 0.85, 0.88, 0.88, 0.86],\n}\nplot_history(history)\nplt.show()\n",
"tests": "import matplotlib.pyplot as plt, numpy as np\nplt.close(\"all\")\nh = {\"loss\": [.7, .4, .3, .2, .1], \"val_loss\": [.71, .5, .33, .36, .4], \"accuracy\": [.5, .8, .9, .95, .99], \"val_accuracy\": [.5, .7, .85, .86, .84]}\nplot_history(h)\nassert plt.get_fignums(), \"I do not see any figure.\"\nax = plt.gcf().axes\nassert len(ax) == 2, f\"The figure should have 2 charts, but it has {len(ax)}. Use plt.subplots(1, 2).\"\ndef lines(a): return [np.asarray(l.get_ydata(), float) for l in a.lines if len(l.get_xdata()) == 5]\nfor a, k, n in ((ax[0], \"loss\", \"left\"), (ax[1], \"accuracy\", \"right\")):\n    L = lines(a)\n    assert len(L) == 2, f\"The {n} chart should have two lines with one point per epoch: training and validation.\"\n    assert np.allclose(L[0], h[k]) and np.allclose(L[1], h[\"val_\" + k]), f'The {n} chart should show \"{k}\" first, then \"val_{k}\".'\n    x = [l for l in a.lines if len(l.get_xdata()) == 5][0].get_xdata()\n    assert list(x) == [1, 2, 3, 4, 5], \"The first epoch is number 1: x should be 1, 2, 3, 4, 5.\"\n    assert a.get_xlabel() and a.get_ylabel(), f\"Put names on the two axes of the {n} chart.\"\n    assert a.get_legend(), f\"The {n} chart needs a legend.\"\nv = [l for l in ax[0].lines if len(l.get_xdata()) == 2 and l.get_xdata()[0] == l.get_xdata()[1]]\nassert v, \"Add a vertical line with axvline in the loss chart.\"\nassert v[0].get_xdata()[0] == 3, f\"The smallest validation loss is at epoch 3, but your line is at {v[0].get_xdata()[0]}.\"\nplt.close(\"all\"); plot_history(h)\n",
"practice": [
{
"h": "<p>Write <code>plot_history(history)</code>. <code>history</code> has the four lists <code>&quot;loss&quot;</code>, <code>&quot;val_loss&quot;</code>, <code>&quot;accuracy&quot;</code>, <code>&quot;val_accuracy&quot;</code>.</p><ul><li>one figure with two charts side by side: the loss on the left, the accuracy on the right</li><li>two lines in each chart: first the training, then the validation. x starts at 1.</li><li>names on all the axes, and a legend in each chart</li><li>in the loss chart, a <strong>vertical</strong> line at the epoch with the smallest validation loss (<code>axvline</code>)</li></ul>"
}
],
"hints": [
"<code>epochs = range(1, len(history[&quot;loss&quot;]) + 1)</code>.",
"A loop avoids writing everything two times: <code>for ax, key in zip(axes, [&quot;loss&quot;, &quot;accuracy&quot;])</code>.",
"The best epoch: <code>history[&quot;val_loss&quot;].index(min(history[&quot;val_loss&quot;])) + 1</code>."
],
"quiz": [
{
"q": "Which lines are on each chart?",
"right": "training and validation",
"wrong": [
"loss and accuracy",
"weights and biases"
],
"see": 0,
"why": "One chart for the loss, and one for the accuracy."
},
{
"q": "What makes the charts easy to read?",
"right": "the same color for \"training\" in both",
"wrong": [
"a new color for each epoch",
"no legend"
],
"see": 1,
"why": "And names on the axes."
},
{
"q": "What do you do before you change something in the network?",
"right": "say in one sentence what the curves show",
"wrong": [
"delete the old curves",
"change three things at once"
],
"see": 3,
"why": "Read first, and then change."
}
],
"summary": [
{
"h": "<p>Make two charts, loss and accuracy, each with two lines: training and validation.</p><h3>What to remember</h3><ul><li>Use the same color for the training in the two charts, and write the names of the axes.</li><li>First say in one sentence what you see. Then change one thing.</li><li>The distance between the two lines shows the overfitting.</li></ul>"
}
]
},
"multilayer-perceptron::build::Save the network and predict from it": {
"level": 2,
"overview": [
{
"h": "<p>The training program and the prediction program are two different programs. A file connects them: it contains the network and everything that the prediction needs.</p><p>The prediction program loads it, reads a dataset, and evaluates the result with the binary cross-entropy.</p>"
}
],
"course": [
{
"h": "<h3>What goes in the file</h3><div class=\"scroll\"><table><tr><th>In the file</th><th>Why</th></tr><tr><td>the sizes, or all the W and b</td><td>to build the same network</td></tr><tr><td>the activation of each layer</td><td>if the user can choose it</td></tr><tr><td>mean and std of the training</td><td>to prepare the new data in the same way</td></tr><tr><td>the names of the features</td><td>if you did not use all of them</td></tr></table></div><h3>Two easy formats</h3><ul><li><strong>JSON:</strong> you can read it. Arrays must become lists: <code>W.tolist()</code>.</li><li><strong>.npz:</strong> made for NumPy, small and exact.</li></ul><p><strong>Example: save the weights in JSON</strong></p>"
},
{
"c": "import json\nimport numpy as np\n\nW = np.random.default_rng(0).normal(size=(2, 2))\nwith open(\"w.json\", \"w\") as f:\n    json.dump({\"W\": W.tolist()}, f)\nwith open(\"w.json\") as f:\n    again = np.array(json.load(f)[\"W\"])\nprint(\"exactly the same:\", np.array_equal(W, again))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>exactly the same: True</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>W.tolist()</code> changes the array into lists, because JSON does not know NumPy.</li><li><code>np.array(...)</code> makes an array again from the lists.</li><li><code>np.array_equal</code> compares all the numbers. True: nothing is lost.</li></ul><p>Avoid pickle if the file can come from another person: it can run hidden code.</p><h3>Binary cross-entropy</h3><p>The subject asks for this number to evaluate the predictions. p is the probability of \"malignant\":</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>E = - mean( y * log(p) + (1 - y) * log(1 - p) )</pre></div></div>"
},
{
"h": "<p>Protect the log: keep p between 1e-15 and 1 − 1e-15.</p><h3>Which mistakes matter?</h3><p>For a cancer, a false negative (the tumor is malignant and the network says benign) is much worse than a false positive. Print the confusion matrix too, and be ready to talk about it at the evaluation.</p>"
}
],
"begin": "import numpy as np\n\nrng = np.random.default_rng(0)\nX = rng.normal(14, 3, (200, 1))\ny = (X[:, 0] > 14).astype(int)\nw, b = 5.0, 0.0          # learned on standardized data\n\n# write your code here\n",
"solved": [
{
"h": "<p>Your prediction program gives an accuracy of 0.62 on the training file, but the training said 0.97. Where is the bug?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The same data should give the same score.</strong> So the bug is between the save and the prediction, not in the learning.</li><li><strong>Compare one example:</strong> print its probabilities at the end of the training, and in the new program.</li><li><strong>If they are different,</strong> compare step by step: the features after the preparation, then the output of layer 1, and so on. The first difference shows the bug.</li><li><strong>The usual reasons:</strong> the mean and the std are not saved, the columns are in another order, or an activation is missing.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# 200 students with one grade\nX = rng.normal(14, 3, (200, 1))\n# the right answers\ny = (X[:, 0] > 14).astype(int)\n# the model, and the mean and std of its training\nw, b, mean, std = 5.0, 0.0, X.mean(), X.std()\n\n# the probability of a yes\nprobability = lambda x: 1 / (1 + np.exp(-(w * x[:, 0] + b)))\n# with the same preparation as in the training: right\nprint(\"with the saved mean and std:\", ((probability((X - mean) / std) > 0.5) == y).mean())\n# without it: the same model is wrong half of the time\nprint(\"without them:               \", ((probability(X) > 0.5) == y).mean())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>with the saved mean and std: 1.0\nwithout them:                0.51</pre></div></div>"
}
],
"starter": "import json\nimport numpy as np\n\ndef save_model(path, model):\n    pass\n\ndef load_model(path):\n    pass\n\ndef evaluate(model, X, y):\n    pass\n\n\nrng = np.random.default_rng(0)\nmodel = {\n    \"W\": [rng.normal(size=(4, 8)), rng.normal(size=(8, 2))],\n    \"b\": [np.zeros(8), np.zeros(2)],\n    \"mean\": np.array([14.0, 19.0, 0.1, 8.0]),\n    \"std\": np.array([3.0, 4.0, 0.02, 2.0]),\n}\nsave_model(\"network.json\", model)\nprint(load_model(\"network.json\"))\n",
"tests": "import numpy as np, os, re\nassert \"pickle\" not in code, \"Do not use pickle.\"\nrng = np.random.default_rng(9)\ndef mk(s): return {\"W\": [rng.normal(size=(a, b)) for a, b in zip(s, s[1:])], \"b\": [rng.normal(size=b) for b in s[1:]], \"mean\": rng.normal(10, 3, s[0]), \"std\": rng.uniform(1, 3, s[0])}\nm = mk([3, 6, 5, 2])\nif os.path.exists(\"net.x\"): os.remove(\"net.x\")\nif os.path.exists(\"net.x.npz\"): os.remove(\"net.x.npz\")\nsave_model(\"net.x\", m)\nassert os.path.exists(\"net.x\"), \"The file does not exist. Use exactly the path that you receive.\" + (\" np.savez adds .npz to the name: give it an open file.\" if os.path.exists(\"net.x.npz\") else \"\")\nsave_model(\"other.x\", mk([3, 4, 2]))\ng = load_model(\"net.x\")\nassert g is not None, \"load_model returns nothing yet.\"\nassert set(g) >= {\"W\", \"b\", \"mean\", \"std\"}, \"The loaded dict needs W, b, mean and std.\"\nassert len(g[\"W\"]) == 3 and len(g[\"b\"]) == 3, \"The number of layers changed.\"\nassert all(isinstance(a, np.ndarray) for a in [*g[\"W\"], *g[\"b\"], g[\"mean\"], g[\"std\"]]), \"After the loading, everything should be a NumPy array, not a list.\"\nassert all(np.array_equal(a, b) for k in (\"W\", \"b\") for a, b in zip(g[k], m[k])) and np.array_equal(g[\"mean\"], m[\"mean\"]) and np.array_equal(g[\"std\"], m[\"std\"]), \"The values changed. Save all the digits.\"\nX = rng.normal(10, 4, (40, 3)); y = rng.integers(0, 2, 40)\nA = (X - m[\"mean\"]) / m[\"std\"]\nfor i in range(3): A = A @ m[\"W\"][i] + m[\"b\"][i]; A = np.maximum(0, A) if i < 2 else A\np = 1 / (1 + np.exp(-(A[:, 1] - A[:, 0]))); q = np.clip(p, 1e-15, 1 - 1e-15)\nwant = -(y * np.log(q) + (1 - y) * np.log(1 - q)).mean(), ((p > .5) == y).mean()\nr = evaluate(m, X, y)\nassert r is not None and len(r) == 2, \"evaluate should return two numbers: bce and accuracy.\"\nassert abs(r[1] - want[1]) < 1e-9, f\"The accuracy should be {want[1]:.3f}, but it is {r[1]:.3f}. Did you standardize with the mean and the std of the model?\"\nassert abs(r[0] - want[0]) < 1e-6, f\"The binary cross-entropy should be {want[0]:.4f}, but it is {r[0]:.4f}. p is the probability of class 1.\"\nm[\"W\"][-1] = m[\"W\"][-1] * 1e4\nassert np.isfinite(evaluate(m, X, y)[0]), \"With a very sure network, the result is not a normal number. Use np.clip before the log, and remove the maximum before the exponential.\"\n",
"practice": [
{
"h": "<p>A model is a dict: <code>{&quot;W&quot;: [...], &quot;b&quot;: [...], &quot;mean&quot;: ..., &quot;std&quot;: ...}</code>. <code>W</code> and <code>b</code> are lists of NumPy arrays (one per layer), and <code>mean</code> and <code>std</code> are NumPy arrays.</p><ol><li><code>save_model(path, model)</code> writes everything in one file. No pickle.</li><li><code>load_model(path)</code> returns the same dict, with NumPy arrays.</li><li><code>evaluate(model, X, y)</code> receives raw features. It returns <code>(bce, accuracy)</code>. Hidden layers: ReLU. End: softmax with 2 classes. y is 1 for malignant.</li></ol>"
}
],
"hints": [
"<code>[w.tolist() for w in model[&quot;W&quot;]]</code> for the lists of arrays, and <code>np.array(...)</code> in the other direction.",
"In <code>evaluate</code>: standardize, then your forward loop, then softmax.",
"<code>p = np.clip(P[:, 1], 1e-15, 1 - 1e-15)</code>."
],
"quiz": [
{
"q": "Why do you save the mean and the std of the training?",
"right": "to prepare the new data in the same way",
"wrong": [
"to train again",
"to make the file bigger"
],
"see": 0,
"why": "The weights know only features that are prepared like this."
},
{
"q": "Why do we keep p between 1e-15 and 1 − 1e-15?",
"right": "log(0) is infinite",
"wrong": [
"the subject wants small numbers",
"to round the result"
],
"see": 2,
"why": "Protect the logarithm."
},
{
"q": "Which mistake is the worst for a cancer?",
"right": "a false negative",
"wrong": [
"a false positive",
"they are the same"
],
"see": 3,
"why": "The tumor is malignant, and the network says benign."
}
],
"summary": [
{
"h": "<p>The file must contain everything that the prediction needs: the weights, the sizes, the mean and the std.</p><h3>What to remember</h3><ul><li>Prepare the new data with the <strong>saved</strong> mean and std.</li><li>Keep p away from 0 and 1 before the logarithm.</li><li>For a cancer, the worst mistake is a false negative, so look at the recall too.</li></ul>"
}
]
},
"multilayer-perceptron::build::Rebuild the same network in PyTorch to compare": {
"level": 2,
"overview": [
{
"h": "<p>The last task is the best proof that you understood: build the same network in PyTorch, put <strong>your</strong> weights in it, and check that the two give the same answers.</p><p>Then you know that your code is right, and you know what PyTorch does inside.</p><p><strong>Reminder:</strong> this page uses a small imitation of PyTorch. Run your final comparison with the real one on your computer.</p>"
}
],
"course": [
{
"h": "<h3>What is the same, what is different</h3><div class=\"scroll\"><table><tr><th>Yours</th><th>PyTorch</th></tr><tr><td><code>X @ W + b</code></td><td><code>nn.Linear</code></td></tr><tr><td>W: (inputs, neurons)</td><td>weight: (neurons, inputs)</td></tr><tr><td><code>np.maximum(0, Z)</code></td><td><code>nn.ReLU()</code></td></tr><tr><td>softmax + cross-entropy</td><td><code>nn.CrossEntropyLoss()</code>, on the raw scores</td></tr><tr><td>your <code>backward</code></td><td><code>loss.backward()</code></td></tr><tr><td>your Adam</td><td><code>torch.optim.Adam</code></td></tr><tr><td>float64</td><td>float32</td></tr></table></div><p>Because of float32, the results are the same only up to about 6 digits.</p><h3>Turn W around</h3><p><strong>Example: put our weights in PyTorch</strong></p>"
},
{
"c": "import numpy as np\nimport torch\nfrom torch import nn\n\nW = np.arange(6.0).reshape(2, 3)\nlayer = nn.Linear(2, 3)\nwith torch.no_grad():\n    layer.weight.copy_(torch.tensor(W.T))\n    layer.bias.copy_(torch.zeros(3))\nx = np.array([[1.0, 2.0]])\nprint(\"NumPy:  \", x @ W)\nprint(\"PyTorch:\", layer(torch.tensor(x).float()))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>NumPy:   [[ 6.  9. 12.]]\nPyTorch: tensor([[ 6.,  9., 12.]], grad_fn=&lt;AddBackward0&gt;)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>PyTorch stores the weights as (outputs, inputs), so we give <code>W.T</code> and not <code>W</code>.</li><li><code>torch.no_grad()</code> says: I change the weights by hand, do not follow this for the gradients.</li><li><code>copy_</code> writes the numbers inside the layer. The <code>_</code> at the end means: change it in place.</li><li>The two lines show 6, 9, 12, so the two networks are the same.</li></ul><h3>Compare in this order</h3><ol><li>The same <strong>scores</strong> for the same weights.</li><li>The same <strong>loss</strong>.</li><li>The same <strong>gradients</strong>.</li><li>The same weights after one step.</li><li>Only then, compare two full trainings. They will not be identical, because the shuffling is different, but the curves should look alike.</li></ol><p>If step 3 fails, the bug is in your backward. You do not need to look anywhere else.</p><h3>Measure the time and the code</h3><p>Count the lines and the seconds of the two versions. It is an interesting thing to show at the evaluation.</p>"
}
],
"begin": "import numpy as np\nimport torch\nfrom torch import nn\n\nrng = np.random.default_rng(0)\nX, y, W = rng.normal(size=(6, 3)), np.array([0, 1, 1, 0, 1, 0]), rng.normal(size=(3, 2))\n\n# write your code here\n",
"solved": [
{
"h": "<p>Compare the gradients of one layer: your formula, and the one of PyTorch.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Same weights:</strong> copy W and b with the transpose.</li><li><strong>Your gradient:</strong> <code>X.T @ (P - Y) / n</code>.</li><li><strong>PyTorch:</strong> loss, <code>backward()</code>, then <code>layer.weight.grad</code>.</li><li><strong>Turn it around too:</strong> the gradient of the weight has the shape (neurons, inputs).</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n# PyTorch, for the tensors and the networks\nimport torch\n# the tools that we need\nfrom torch import nn\n\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# examples, answers and weights\nX, y, W = rng.normal(size=(6, 3)), np.array([0, 1, 1, 0, 1, 0]), rng.normal(size=(3, 2))\n# the scores\nZ = X @ W\n# softmax, row by row\nP = np.exp(Z) / np.exp(Z).sum(axis=1, keepdims=True)\n# the gradient with your formula\nmine = X.T @ (P - np.eye(2)[y]) / 6\n\n# the same layer in PyTorch\nlayer = nn.Linear(3, 2, bias=False)\n# no gradient is needed for a copy\nwith torch.no_grad():\n    # copy our weights (PyTorch keeps them turned)\n    layer.weight.copy_(torch.tensor(W.T))\n# the same loss\nloss = nn.CrossEntropyLoss()(layer(torch.tensor(X).float()), torch.tensor(y))\n# PyTorch calculates its gradient\nloss.backward()\n# almost 0: the two gradients are the same\nprint(\"biggest difference:\", np.abs(mine - layer.weight.grad.numpy().T).max())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>biggest difference: 6.91763013538349e-08</pre></div></div>"
}
],
"starter": "import numpy as np\nimport torch\nfrom torch import nn\n\ndef forward(X, layers):\n    for i, (W, b) in enumerate(layers):\n        X = X @ W + b\n        if i < len(layers) - 1:\n            X = np.maximum(0, X)\n    return X\n\ndef to_torch(layers):\n    pass\n\ndef compare(layers, X, y):\n    pass\n\n\nrng = np.random.default_rng(0)\nlayers = [(rng.normal(size=(4, 8)), rng.normal(size=8)), (rng.normal(size=(8, 2)), rng.normal(size=2))]\nX, y = rng.normal(size=(10, 4)), rng.integers(0, 2, 10)\nprint(to_torch(layers))\nprint(compare(layers, X, y))\n",
"tests": "import numpy as np, torch\nfrom torch import nn\nrng = np.random.default_rng(2)\ns = [4, 7, 6, 2]\nL = [(rng.normal(size=(a, b)), rng.normal(size=b)) for a, b in zip(s, s[1:])]\nkeep = [(W.copy(), b.copy()) for W, b in L]\nX, y = rng.normal(size=(30, 4)), rng.integers(0, 2, 30)\nm = to_torch(L)\nassert m is not None, \"to_torch returns nothing yet.\"\nassert isinstance(m, nn.Module), \"to_torch should return a PyTorch model.\"\nlin = [k for k in m.modules() if isinstance(k, nn.Linear)]\nassert [(k.in_features, k.out_features) for k in lin] == [(4, 7), (7, 6), (6, 2)], f\"The layers should be 4 → 7, 7 → 6, 6 → 2. You have {[(k.in_features, k.out_features) for k in lin]}.\"\nwith torch.no_grad():\n    for i, k in enumerate(lin):\n        assert np.allclose(k.weight.detach().numpy(), L[i][0].T, atol=1e-5), f\"The weights of layer {i + 1} are not yours. Copy W.T.\"\n        assert np.allclose(k.bias.detach().numpy(), L[i][1], atol=1e-5), f\"The bias of layer {i + 1} is not yours.\"\n    out = m(torch.tensor(X).float()).numpy()\nA = X\nfor i, (W, b) in enumerate(L): A = A @ W + b; A = np.maximum(0, A) if i < 2 else A\nassert np.allclose(out, A, atol=1e-4), \"The weights are right, but the scores are different. A ReLU after each hidden layer, and nothing at the end.\"\nassert all(p.requires_grad for p in m.parameters()), \"The parameters should still accept gradients.\"\nr = compare(L, X, y)\nassert r is not None and len(r) == 2, \"compare should return two numbers: the loss, and the biggest difference.\"\nZ = A - A.max(1, keepdims=True); want = -(Z - np.log(np.exp(Z).sum(1, keepdims=True)))[np.arange(30), y].mean()\nassert abs(float(r[0]) - want) < 1e-4, f\"The loss should be {want:.4f}, but it is {float(r[0]):.4f}. Give the raw scores to CrossEntropyLoss.\"\nassert 0 <= float(r[1]) < 1e-4, f\"The biggest difference should be tiny, but it is {float(r[1])}. Use the absolute value, then the maximum.\"\nassert all(np.array_equal(a[0], b[0]) for a, b in zip(L, keep)), \"Do not change the NumPy weights.\"\n",
"practice": [
{
"h": "<p><code>layers</code> is a list of <code>(W, b)</code> from your NumPy network. W has the shape (inputs, neurons).</p><ol><li><code>to_torch(layers)</code> returns an <code>nn.Sequential</code> with the same weights: a ReLU after each hidden layer, and raw scores at the end.</li><li><code>compare(layers, X, y)</code> returns two numbers: the loss of the PyTorch model on the data, and the biggest absolute difference between its scores and the scores of NumPy. X and y are NumPy arrays.</li></ol>"
}
],
"hints": [
"For each layer: <code>linear = nn.Linear(W.shape[0], W.shape[1])</code>, then copy inside <code>torch.no_grad()</code>.",
"Remove the last ReLU: <code>nn.Sequential(*parts[:-1])</code>.",
"In <code>compare</code>: <code>scores = model(torch.tensor(X).float())</code>, then <code>scores.detach().numpy()</code> for the difference."
],
"quiz": [
{
"q": "What do you do with your W before you put it in <code>nn.Linear</code>?",
"right": "turn it around: <code>W.T</code>",
"wrong": [
"divide it by 2",
"nothing"
],
"see": 1,
"why": "PyTorch stores (neurons, inputs)."
},
{
"q": "What do you compare first?",
"right": "the scores, for the same weights",
"wrong": [
"two full trainings",
"the time"
],
"see": 2,
"why": "Then the loss, the gradients, and one step."
},
{
"q": "The scores and the loss are the same, but the gradients are not. Where is the bug?",
"right": "in your backward",
"wrong": [
"in your forward",
"in PyTorch"
],
"see": 2,
"why": "You do not need to look anywhere else."
}
],
"summary": [
{
"h": "<p>Put your weights in a PyTorch network. If the two give the same numbers, your code is right.</p><h3>What to remember</h3><ul><li>Turn the weights around: <code>W.T</code>, because PyTorch stores (neurons, inputs).</li><li>Compare in this order: scores, loss, gradients, one step.</li><li>The first difference shows you where the bug is.</li></ul>"
}
]
}
});
