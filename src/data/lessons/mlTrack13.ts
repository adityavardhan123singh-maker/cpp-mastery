import type { LessonData } from '../../types/curriculum';

export const ML_TRACK13_LESSONS: LessonData[] = [
  {
    id: 'ch-50',
    chapterNumber: 22,
    trackId: 13,
    language: 'python',
    title: 'Supervised Learning: Regression, Overfitting & Evaluation Metrics',
    subtitle: 'Train/Test split, Data Leakage, Bias-Variance, Gradient Descent, Sigmoid & Precision/Recall/F1',
    mentalModel:
      'Think of **Underfitting (High Bias)** as studying zero notes before an exam, **Overfitting (High Variance)** as memorizing exact practice-test answers word-for-word (ace practice, bomb unseen questions!), and **Data Leakage** as accidentally peeking at test answers while scaling training features!',
    keyTakeaways: [
      'Machine Learning splits into **Supervised** (labeled `X -> y`: Regression continuous, Classification discrete), **Unsupervised** (unlabeled structure: Clustering, PCA), and **Reinforcement Learning** (reward-driven sequential policies).',
      'ALWAYS run `train_test_split` **BEFORE** fitting scalers (`StandardScaler`, `MinMaxScaler`) or imputers — fitting a scaler on the whole dataset leaks Test mean/std into Training (**Data Leakage**!).',
      '**Linear Regression** optimizes weights via **Gradient Descent** (`w -= lr * grad`) minimizing MSE ($\\frac{1}{n}\\sum(y - \\hat{y})^2$); **Logistic Regression** maps scores via **Sigmoid** $\\sigma(z) = \\frac{1}{1+e^{-z}}$ minimizing Binary Cross-Entropy.',
      'NEVER trust raw **Accuracy** on imbalanced data (99% healthy, 1% fraud -> predicting "healthy" always scores 99%!). Use **Confusion Matrix** (`TP, FP, FN, TN`), **Precision** ($\\frac{TP}{TP+FP}$), **Recall** ($\\frac{TP}{TP+FN}$), and **$F_1$** ($\\frac{2PR}{P+R}$).',
    ],
    conceptSteps: [
      {
        title: '1. Data Leakage, Feature Scaling & Bias-Variance Tradeoff',
        subtopics: [
          'Train / Validation / Test Split Discipline',
          'Data Leakage via Full-Dataset Scaling',
          'StandardScaler (.fit on Train, .transform on Test)',
          'Underfitting (High Bias) vs Overfitting (High Variance)',
          'Remedies (More Data, Regularization, Pruning, CV)',
        ],
        analogy:
          'Standardizing (`(x - mean) / std`) across ALL rows before splitting lets test-set extremes shift your training scale — always `.fit()` strictly on `X_train`, then only `.transform()` on `X_val` and `X_test`!',
        explanation:
          'Before training any model, split data into Training, Validation, and Test sets so your final evaluation remains an honest unseen exam. Fitting scalers or imputers on the entire dataset before splitting leaks test-set mean and standard deviation into training (**Data Leakage**), artificially inflating validation scores. Beyond leakage, diagnose model generalization via the **Bias-Variance Tradeoff**: **High Bias (Underfitting)** happens when a model is too simple (like fitting a straight line to a parabola), causing high error on BOTH Train and Test. **High Variance (Overfitting)** happens when a model memorizes training noise (like an unconstrained depth-30 Decision Tree), giving near-100% Train accuracy yet poor Test accuracy. Fix overfitting with more training data, `L1`/`L2` regularization, shallow depth limits, or cross-validation.',
        snippet: `import numpy as np

X_train = np.array([10.0, 20.0, 30.0])
X_test = np.array([40.0])

# SAFE: compute stats from X_train ONLY!
mu, sigma = X_train.mean(), X_train.std()
X_train_scaled = (X_train - mu) / sigma
X_test_scaled = (X_test - mu) / sigma
print("Scaled test safely:", round(float(X_test_scaled[0]), 2))`,
        examples: [
          {
            label: 'Normal: Train-Only Standardization Without Data Leakage',
            code: `import numpy as np

X_train = np.array([10.0, 20.0, 30.0])
X_test = np.array([50.0])
mu, sd = X_train.mean(), X_train.std()
print("Train mu/sd:", round(float(mu), 1), round(float(sd), 2))
print("Test z-score:", round(float((X_test[0] - mu) / sd), 2))`,
            expectedOutput: 'Train mu/sd: 20.0 8.16\nTest z-score: 3.67',
            whyItWorks: 'Computing `mu` and `sd` solely from `X_train` keeps `X_test` completely unseen during `.fit()`, then `.transform()` applies those exact training parameters.',
          },
          {
            label: 'Edge/Trap: Leaky Scaling Shifts Training Values Using Test Outlier',
            code: `import numpy as np

X_train = np.array([10.0, 20.0, 30.0])
X_test = np.array([1000.0])
leaky_all = np.concatenate([X_train, X_test])
print("Leaky mean:", leaky_all.mean(), "| Safe train mean:", X_train.mean())`,
            expectedOutput: 'Leaky mean: 265.0 | Safe train mean: 20.0',
            whyItWorks: 'Fitting on the combined dataset lets one test outlier drag the mean from `20.0` to `265.0`, corrupting every scaled training point.',
          },
          {
            label: 'Real Mini-Scenario: Diagnosing Bias vs Variance From Train/Test Errors',
            code: `def diagnose(train_err, val_err):
    if train_err > 0.20 and val_err > 0.20:
        return "High Bias (Underfitting)"
    if val_err - train_err > 0.15:
        return "High Variance (Overfitting)"
    return "Well-Balanced Fit"

print(diagnose(0.28, 0.30), "|", diagnose(0.01, 0.24))`,
            expectedOutput: 'High Bias (Underfitting) | High Variance (Overfitting)',
            whyItWorks: 'High error on both sets signals underfitting, whereas near-zero train error paired with a large validation gap signals overfitting.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Data Leakage', meaning: 'Test distribution stats sneaking into preprocessing/training' },
          { symbol: 'Underfitting (Bias)', meaning: 'High Train error AND high Test error (model too simple)' },
          { symbol: 'Overfitting (Variance)', meaning: 'Tiny Train error, huge Test error (memorized training noise)' },
        ],
        rememberHook: 'Split FIRST, `.fit()` on Train ONLY, `.transform()` on Train & Test; high Train+Test error = Bias, Train<<Test error = Variance!',
        checkQuestion: 'Why does fitting `StandardScaler` before `train_test_split` cause Data Leakage, and how do train vs validation errors distinguish Bias from Variance? Ready for Topic 2?',
      },
      {
        title: '2. Linear Regression, Gradient Descent & Logistic Sigmoid',
        subtopics: [
          'Linear Regression y_hat = w^T x + b',
          'MSE, RMSE & R^2 Goodness-of-Fit',
          'Gradient Descent Update (w -= η * grad)',
          'Learning Rate η Too Small vs Diverging',
          'Logistic Sigmoid σ(z) = 1 / (1 + e^(-z))',
        ],
        analogy:
          '**Gradient Descent** walks downhill blindfolded: feel the slope (**gradient** `∇L`) and step in the opposite direction weighted by Learning Rate `η`!',
        explanation:
          'Linear Regression predicts continuous targets via `y_hat = w^T x + b`, minimizing **Mean Squared Error (MSE)** and scored by **R^2 = 1 - sum((y - y_hat)^2) / sum((y - y_mean)^2)**, where `1.0` is a perfect fit and `0.0` is no better than predicting the constant mean. Iterative optimization updates weights with **Gradient Descent**: `w -= lr * grad`. Too tiny a learning rate `η` crawls slowly, while too large an `η` overshoots the valley and diverges! For binary classification, **Logistic Regression** passes the linear logit `z = w^T x + b` through the **Sigmoid** function `σ(z) = 1 / (1 + exp(-z))` into `(0, 1)` probabilities, minimizing Binary Cross-Entropy and predicting `1` when probability `>= threshold` (`0.5` default).',
        snippet: `import numpy as np

def sigmoid(z):
    return 1.0 / (1.0 + np.exp(-z))

logits = np.array([-2.0, 0.0, 2.0])
probs = sigmoid(logits)
print("Probs:", np.round(probs, 3))  # [0.119, 0.5, 0.881]`,
        examples: [
          {
            label: 'Normal: Sigmoid Probabilities & R^2 Computation',
            code: `import math

def sigmoid(z):
    return 1.0 / (1.0 + math.exp(-z))

y = [10.0, 20.0, 30.0]
y_hat = [11.0, 19.0, 30.0]
ss_res = sum((a - b) ** 2 for a, b in zip(y, y_hat))
mean_y = sum(y) / len(y)
ss_tot = sum((a - mean_y) ** 2 for a in y)
print("R2:", round(1 - ss_res / ss_tot, 3), "| sig(0):", sigmoid(0))`,
            expectedOutput: 'R2: 0.99 | sig(0): 0.5',
            whyItWorks: '`R^2` compares model squared error (`2.0`) against baseline variance (`200.0`) giving `0.99`, and `sigmoid(0)` always equals `0.5`.',
          },
          {
            label: 'Edge/Trap: Overshooting Minimum With Too-Large Learning Rate η',
            code: `def step_gd(lr, steps=4):
    w = 4.0   # Minimize L(w) = w^2, grad = 2*w
    for _ in range(steps):
        w = w - lr * (2 * w)
    return round(w, 2)

print("Good lr=0.2 ->", step_gd(0.2), "| Diverging lr=1.2 ->", step_gd(1.2))`,
            expectedOutput: 'Good lr=0.2 -> 0.52 | Diverging lr=1.2 -> 15.37',
            whyItWorks: 'With `lr = 0.2`, `w` shrinks smoothly toward `0`; with `lr = 1.2`, each step jumps past `0` to a larger magnitude (`4 -> -5.6 -> 7.84...`).',
          },
          {
            label: 'Real Mini-Scenario: Fitting 1D Line Weight via 3 Gradient Descent Steps',
            code: `x, y = [1.0, 2.0, 3.0], [2.0, 4.0, 6.0]  # True slope w = 2.0
w, lr = 0.0, 0.1
for _ in range(5):
    grad = sum(2 * (w * xi - yi) * xi for xi, yi in zip(x, y)) / len(x)
    w -= lr * grad
print("Learned slope w:", round(w, 3))`,
            expectedOutput: 'Learned slope w: 1.999',
            whyItWorks: 'Subtracting `lr * d(MSE)/dw` rapidly steers `w` from `0.0` to the exact true slope `2.0`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'w = w - lr * grad', meaning: 'Gradient Descent step downhill on loss surface' },
          { symbol: 'R^2 Score', meaning: 'Fraction of target variance explained by model (1.0 = perfect)' },
          { symbol: 'Sigmoid σ(z)', meaning: 'Squashes (-inf, +inf) scores cleanly into (0, 1) probabilities' },
        ],
        rememberHook: 'Learning rate `η` too tiny -> slow convergence; `η` too large -> overshoots and diverges! `sigmoid(0) == 0.5`.',
        checkQuestion: 'What happens when the Gradient Descent learning rate `η` is too large, and what range of outputs does Sigmoid produce? Ready for Topic 3?',
      },
      {
        title: '3. Decision Trees (Gini / Entropy) & K-Nearest Neighbors (KNN)',
        subtopics: [
          'KNN Lazy Distance Voting (Euclidean)',
          'Why KNN Requires Feature Scaling',
          'Decision Tree Recursive Splitting',
          'Gini Impurity (1 - sum(p_i ** 2)) & Entropy',
          'Controlling Overfitting via max_depth',
        ],
        analogy:
          '**KNN** needs ZERO training equation — it saves points and votes using the `K` closest neighbors at prediction time (lazy learner, very sensitive to feature scale!).',
        explanation:
          'Because **KNN** computes Euclidean distances (`sqrt(sum((a - b) ** 2))`), unscaled Salary (`100,000`) completely swamps Age (`25`) unless features are scaled first! Choosing `K` balances noise (`K = 1` overfits) vs smoothing (`K` too large underfits). Meanwhile, **Decision Trees** are scale-invariant because each split only thresholds one feature at a time, picking splits that maximize Information Gain by lowering **Gini Impurity** (`1 - sum(p_i ** 2)`) or **Entropy** (`-sum(p_i * log2(p_i))`). A pure leaf has `Gini == 0.0` and `Entropy == 0.0`, while a 50/50 binary split has maximum `Gini == 0.5` and `Entropy == 1.0`. Cap `max_depth` or `min_samples_leaf` so trees do not memorize noise!',
        snippet: `import numpy as np
# Gini impurity of a 50/50 split vs pure 100/0 leaf:
def gini(counts):
    p = np.array(counts) / sum(counts)
    return float(1.0 - np.sum(p ** 2))
print("50/50 Gini:", gini([5, 5]), "| Pure Gini:", gini([10, 0]))`,
        examples: [
          {
            label: 'Normal: Comparing Gini Impurity & Entropy Across Splits',
            code: `import math

def gini(counts):
    tot = sum(counts)
    return round(1.0 - sum((c / tot) ** 2 for c in counts if c), 3)

def entropy(counts):
    tot = sum(counts)
    return round(-sum((c / tot) * math.log2(c / tot) for c in counts if c), 3)

print("50/50 -> Gini:", gini([5, 5]), "Ent:", entropy([5, 5]))
print("90/10 -> Gini:", gini([9, 1]), "Ent:", entropy([9, 1]))`,
            expectedOutput: '50/50 -> Gini: 0.5 Ent: 1.0\n90/10 -> Gini: 0.18 Ent: 0.469',
            whyItWorks: 'Balanced 50/50 nodes maximize impurity (`Gini=0.5`, `Entropy=1.0`), whereas skewed 90/10 nodes drop sharply toward `0.0`.',
          },
          {
            label: 'Edge/Trap: Unscaled Salary Dominates KNN Distance Over Age',
            code: `import math

a = (25, 50000)   # (age, salary)
b = (65, 50000)   # 40 years older, same salary!
c = (25, 50100)   # Same age, 100 higher salary!
d_age_diff = math.dist(a, b)
d_sal_diff = math.dist(a, c)
print("Dist(age+40):", d_age_diff, "| Dist(sal+100):", d_sal_diff)`,
            expectedOutput: 'Dist(age+40): 40.0 | Dist(sal+100): 100.0',
            whyItWorks: 'Without feature scaling, a tiny `100` currency shift outweighs a massive `40`-year age difference (`100.0 > 40.0`), distorting KNN neighbors.',
          },
          {
            label: 'Real Mini-Scenario: 3-NN Majority Vote Classifier',
            code: `import math

train = [((1.0, 1.0), "A"), ((1.2, 0.9), "A"), ((5.0, 5.0), "B"), ((4.8, 5.2), "B")]
query = (1.5, 1.2)
nearest = sorted(train, key=lambda row: math.dist(row[0], query))[:3]
votes = [label for _, label in nearest]
pred = max(set(votes), key=votes.count)
print("3-NN votes:", votes, "-> Pred:", pred)`,
            expectedOutput: "3-NN votes: ['A', 'A', 'B'] -> Pred: A",
            whyItWorks: 'Sorting stored training points by Euclidean distance to `query` and taking the majority label among the top `K = 3` yields `"A"`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'KNN Scaling Rule', meaning: 'MUST normalize features before Euclidean distance voting' },
          { symbol: 'Gini = 0', meaning: 'Pure leaf node where all samples share 1 class (max 0.5 for 2 classes)' },
          { symbol: 'max_depth', meaning: 'Key hyperparameter preventing Decision Tree overfitting' },
        ],
        rememberHook: 'Trees do NOT care about feature scaling; KNN, SVM, Linear/Logistic Regression & Neural Nets ALL DO!',
        checkQuestion: 'Why does KNN break on unscaled features while Decision Trees remain unaffected, and what Gini value means a pure leaf? Ready for Topic 4?',
      },
      {
        title: '4. Confusion Matrix, Precision, Recall, F1 & Threshold Tuning',
        subtopics: [
          'Why Accuracy Misleads on Imbalanced Data',
          'Confusion Matrix (TP, FP, FN, TN)',
          'Precision = TP / (TP + FP) vs Recall = TP / (TP + FN)',
          'F1 Harmonic Mean = 2 * P * R / (P + R)',
          'Threshold Tuning Precision-Recall Tradeoff',
        ],
        analogy:
          '**Precision** asks: "When the fire alarm rings, how often is there actually a fire?" **Recall** asks: "Out of all real fires, how many did our alarm catch?"',
        explanation:
          'On imbalanced datasets (like 99% healthy and 1% fraud), predicting `"healthy"` every time scores 99% **Accuracy** while catching zero fraud! Always inspect the **Confusion Matrix**: `TP` (true=`1`, pred=`1`), `FP` (false alarm: true=`0`, pred=`1`), `FN` (missed positive: true=`1`, pred=`0`), and `TN` (true=`0`, pred=`0`). **Precision** (`TP / (TP + FP)`) measures positive prediction quality (crucial for spam filters so real emails aren\'t blocked). **Recall** (`TP / (TP + FN)`) measures positive coverage (crucial for cancer or fraud screening so positives aren\'t missed). Raising the probability threshold raises Precision and lowers Recall; **F1 Score** (`2 * P * R / (P + R)`) uses the harmonic mean so a terrible score in either metric pulls F1 sharply down.',
        snippet: `import numpy as np
y_t = np.array([1, 0, 1, 1, 0])
y_p = np.array([1, 1, 1, 0, 0])
tp = int(np.sum((y_t == 1) & (y_p == 1)))
fp = int(np.sum((y_t == 0) & (y_p == 1)))
fn = int(np.sum((y_t == 1) & (y_p == 0)))
prec = tp / (tp + fp)
rec = tp / (tp + fn)
print(f"P={prec:.2f} R={rec:.2f} F1={2*prec*rec/(prec+rec):.2f}")`,
        examples: [
          {
            label: 'Normal: Computing Precision, Recall & F1 From Predictions',
            code: `y_true = [1, 0, 1, 1, 0]
y_pred = [1, 1, 1, 0, 0]
tp = sum(t == 1 and p == 1 for t, p in zip(y_true, y_pred))
fp = sum(t == 0 and p == 1 for t, p in zip(y_true, y_pred))
fn = sum(t == 1 and p == 0 for t, p in zip(y_true, y_pred))
prec, rec = tp / (tp + fp), tp / (tp + fn)
f1 = 2 * prec * rec / (prec + rec)
print(f"P={prec:.2f} R={rec:.2f} F1={f1:.2f}")`,
            expectedOutput: 'P=0.67 R=0.67 F1=0.67',
            whyItWorks: 'With `TP=2`, `FP=1`, and `FN=1`, both Precision (`2/3`) and Recall (`2/3`) equal `0.67`, giving harmonic mean `F1 = 0.67`.',
          },
          {
            label: 'Edge/Trap: Arithmetic Mean vs Harmonic Mean F1 on Imbalanced P/R',
            code: `p, r = 1.0, 0.02
arith = (p + r) / 2
f1 = 2 * p * r / (p + r)
print(f"Misleading avg={arith:.2f} | Honest F1={f1:.3f}")`,
            expectedOutput: 'Misleading avg=0.51 | Honest F1=0.039',
            whyItWorks: 'Even with `100%` Precision, missing `98%` of positives (`Recall=0.02`) drives harmonic mean `F1` down to `0.039` instead of `0.51`.',
          },
          {
            label: 'Real Mini-Scenario: Sweeping Probability Thresholds for Recall vs Precision',
            code: `probs = [0.9, 0.6, 0.4, 0.2]
y_true = [1, 0, 1, 0]
for th in [0.5, 0.35]:
    preds = [1 if p >= th else 0 for p in probs]
    tp = sum(t == 1 and p == 1 for t, p in zip(y_true, preds))
    fp = sum(t == 0 and p == 1 for t, p in zip(y_true, preds))
    fn = sum(t == 1 and p == 0 for t, p in zip(y_true, preds))
    print(f"th={th}: Prec={tp/(tp+fp):.2f}, Rec={tp/(tp+fn):.2f}")`,
            expectedOutput: 'th=0.5: Prec=0.50, Rec=0.50\nth=0.35: Prec=0.67, Rec=1.00',
            whyItWorks: 'Lowering the decision threshold from `0.5` to `0.35` catches the `0.4` positive case, boosting Recall from `0.50` to `1.00`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Precision = TP/(TP+FP)', meaning: 'Minimizing False Positives (spam filter shouldn\'t block real mail)' },
          { symbol: 'Recall = TP/(TP+FN)', meaning: 'Minimizing False Negatives (cancer/fraud detection)' },
          { symbol: 'F1 Score', meaning: 'Harmonic mean 2*P*R/(P+R) balancing Precision & Recall cleanly' },
        ],
        rememberHook: 'Spam filter prioritizes **Precision** (no lost real emails); Disease/fraud detector prioritizes **Recall** (catch every case)!',
        checkQuestion: 'Why does F1 use the harmonic mean instead of a simple average of Precision and Recall, and how does lowering threshold affect Recall? Ready for Memory Trace & Lab 50?',
      },
    ],
    memoryHooks: [
      { question: 'Why is Accuracy dangerous on a 99% negative dataset?', answer: 'A dumb classifier always outputting `0` gets 99% Accuracy while having **0.0 Recall** on real positives!' },
      { question: 'How do you prevent preprocessing **Data Leakage**?', answer: 'Split Train/Test first, then fit scalers/imputers ONLY on `X_train` and apply `.transform()` to `X_test`.' },
      { question: 'What diagnoses Overfitting vs Underfitting?', answer: 'Overfitting: very low Train error + high Test error; Underfitting: high Train AND high Test error.' },
    ],
    predictBeforeRun: {
      prompt: 'A cancer detector predicts `[0, 0, 0, 0]` on ground truth `[0, 0, 0, 1]`. What are Accuracy and Recall?',
      brokenCode: `# y_true = [0, 0, 0, 1], y_pred = [0, 0, 0, 0]`,
      fixedCode: 'Accuracy = 0.75, Recall = 0.00.',
      options: [
        'Accuracy = 1.00, Recall = 1.00',
        'Accuracy = 0.75, Recall = 1.00',
        'Accuracy = 0.75, Recall = 0.00',
        'Accuracy = 0.25, Recall = 0.50',
      ],
      correctIndex: 2,
      explanation: '`3` of `4` negatives match (`TN = 3`), giving `Accuracy = 3/4 = 0.75`, while `TP = 0, FN = 1` gives `Recall = 0 / (0 + 1) = 0.00`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'Thresholding `y_pred = (probs >= th)` converts continuous Sigmoid probabilities into binary `{0, 1}` predictions.',
        codeExcerpt: 'y_pred = (probs >= th).astype(int)',
        cells: [
          { id: 'prb', name: 'y_prob', type: 'ndarray', value: '[0.9, 0.4, 0.7, 0.2]', address: '0xH100', region: 'heap', note: 'Model confidences' },
          { id: 'prd', name: 'y_pred (th=0.5)', type: 'ndarray', value: '[1, 0, 1, 0]', address: '0xH140', region: 'heap', note: 'Binary decisions' },
        ],
      },
      {
        step: 2,
        line: 9,
        caption: 'Confusion Matrix counts `(TP, FP, FN, TN)` vectorially via NumPy boolean masks to compute Precision, Recall & F1 safely.',
        codeExcerpt: 'f1 = 2 * prec * rec / (prec + rec)',
        cells: [
          { id: 'cm', name: 'F1 Harmonic Mean', type: 'float', value: '0.800', address: '0xH180', region: 'stack', note: 'Zero-div guarded' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the safe ML preprocessing + metric computation steps without Data Leakage:',
      lines: [
        'X_train, X_test, y_train, y_test = split(X, y)',
        'mu, std = X_train.mean(axis=0), X_train.std(axis=0)',
        'X_train_s, X_test_s = (X_train - mu) / std, (X_test - mu) / std',
        'model.fit(X_train_s, y_train)',
        'score = evaluate_f1(y_test, model.predict(X_test_s))',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Split first -> compute stats ONLY from X_train -> transform both -> fit model -> evaluate on test.',
    },
    challenge: {
      title: 'ML Lab 1: Vectorized Confusion Matrix, Precision, Recall & F1 Scorer',
      prompt:
        'Read 3 lines:\n- Line 1: space-separated ground-truth binary labels `0`/`1` (`y_true`)\n- Line 2: space-separated predicted probabilities in `[0.0, 1.0]` (`y_prob`)\n- Line 3: classification threshold float `th`\nUsing NumPy:\n1. Set `y_pred = (y_prob >= th).astype(int)`.\n2. Compute `TP`, `FP`, `FN`, `TN`.\n3. Compute `acc = (TP + TN) / len(y_true)`, `prec = TP / (TP + FP)` (0.0 if denom==0), `rec = TP / (TP + FN)` (0.0 if denom==0), and `f1 = 2 * prec * rec / (prec + rec)` (0.0 if `prec + rec == 0`).\nPrint 2 lines:\n1. `TP=<int> FP=<int> FN=<int> TN=<int>`\n2. `acc=<float:.3f> prec=<float:.3f> rec=<float:.3f> f1=<float:.3f>`',
      starterFiles: {
        'main.py': `import numpy as np

y_true = np.array(list(map(int, input().split())))
y_prob = np.array(list(map(float, input().split())))
th = float(input())

# TODO: compute y_pred = (y_prob >= th).astype(int)
# TODO: compute TP, FP, FN, TN and guarded acc, prec, rec, f1
# TODO: print both formatted summary lines
`,
      },
      solutionCode: `import numpy as np

y_true = np.array(list(map(int, input().split())))
y_prob = np.array(list(map(float, input().split())))
th = float(input())

y_pred = (y_prob >= th).astype(int)
tp = int(np.sum((y_true == 1) & (y_pred == 1)))
fp = int(np.sum((y_true == 0) & (y_pred == 1)))
fn = int(np.sum((y_true == 1) & (y_pred == 0)))
tn = int(np.sum((y_true == 0) & (y_pred == 0)))

acc = (tp + tn) / len(y_true)
prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
f1 = (2 * prec * rec) / (prec + rec) if (prec + rec) > 0 else 0.0

print(f"TP={tp} FP={fp} FN={fn} TN={tn}")
print(f"acc={acc:.3f} prec={prec:.3f} rec={rec:.3f} f1={f1:.3f}")
`,
      testCases: [
        {
          id: 'tc-50-1',
          tier: 'basic',
          label: 'Balanced predictions with threshold=0.5',
          stdin: '1 0 1 1 0 0\n0.9 0.6 0.8 0.3 0.2 0.1\n0.5\n',
          expectedStdout: 'TP=2 FP=1 FN=1 TN=2\nacc=0.667 prec=0.667 rec=0.667 f1=0.667',
        },
        {
          id: 'tc-50-2',
          tier: 'edge',
          label: 'Zero positive predictions safely guard Precision/Recall/F1 = 0.000',
          stdin: '0 0 0 1\n0.1 0.2 0.3 0.4\n0.9\n',
          expectedStdout: 'TP=0 FP=0 FN=1 TN=3\nacc=0.750 prec=0.000 rec=0.000 f1=0.000',
        },
        {
          id: 'tc-50-3',
          tier: 'stress',
          label: 'Boundary probability == threshold counts as Positive (>= th)',
          stdin: '1 1 0 0\n0.50 0.49 0.50 0.10\n0.50\n',
          expectedStdout: 'TP=1 FP=1 FN=1 TN=1\nacc=0.500 prec=0.500 rec=0.500 f1=0.500',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Data Leakage & Zero-Division Bugs',
      context: 'Select ALL buggy lines in this ML pipeline.',
      lines: [
        'import numpy as np',
        'scaler_mean, scaler_std = X_all.mean(), X_all.std()',
        'X_train_s = (X_train - scaler_mean) / scaler_std',
        'prec = tp / (tp + fp)  # assume tp == 0 and fp == 0 possible',
        'y_pred = (probs >= 0.5).astype(int)',
      ],
      acceptedLines: [1, 3],
      explanation:
        'Line 2 leaks Test set mean/std into training (`scaler_mean` MUST be computed on `X_train` ONLY!). Line 4 throws `ZeroDivisionError` when a strict threshold makes zero positive predictions (`tp + fp == 0`).',
      fixSnippet: `mu, sd = X_train.mean(), X_train.std()
prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain Preprocessing Data Leakage, Bias-Variance tradeoff, and why imbalanced classification needs Precision/Recall/F1 over raw Accuracy.',
      rubricKeywords: ['leakage', 'bias', 'variance', 'precision', 'recall', 'f1'],
      sampleChecklist: [
        'Fit scalers strictly on X_train before transforming X_test.',
        'High Bias = underfitting; High Variance = overfitting.',
        'Imbalanced data inflates Accuracy; Precision tracks false alarms, Recall tracks missed positives, F1 balances both.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Remember: Regularization (`L1`/`L2`) shrinks weights on noisy features; dropping threshold increases Recall while decreasing Precision!',
      ],
      underTheHood: [
        'Logistic Regression uses the convex log-loss (Binary Cross-Entropy) instead of MSE because MSE combined with Sigmoid produces a non-convex surface with flat local plateaus.',
      ],
    },
  },
  {
    id: 'ch-51',
    chapterNumber: 23,
    trackId: 13,
    language: 'python',
    title: 'Unsupervised Learning, Regularization, Cross-Validation & Ensembles',
    subtitle: 'k-Fold CV, L1/L2 Regularization, K-Means Clustering (Inertia), PCA & Random Forest vs Boosting',
    mentalModel:
      'Think of **K-Means** as dropping $K$ magnets onto a scatter plot and repeating "claim nearest points -> jump magnet to center of your points" until settled; think of **Bagging (Random Forest)** as polling 100 independent doctors in parallel, while **Boosting (XGBoost)** passes each previous doctor\'s mistakes to the next specialist sequentially!',
    keyTakeaways: [
      '**$k$-Fold Cross-Validation** splits training data into $k$ slices, training/validating $k$ times so no lucky single split biases hyperparameter selection (keep Test set completely untouched for final reporting!).',
      '**Regularization** prevents huge overfitted weights: **L1 (Lasso)** adds $\\lambda \\sum |w_i|$ pushing noisy weights to **exact zero** (built-in feature selection!); **L2 (Ridge)** adds $\\lambda \\sum w_i^2$ shrinking weights smoothly toward zero.',
      '**K-Means Clustering** alternates (1) **Assignment** (`argmin_j ||x_i - c_j||^2`) and (2) **Centroid Update** (`mean` of assigned points), minimizing within-cluster sum of squares (**WCSS / Inertia**). Pick $K$ with the **Elbow Method**.',
      '**PCA** projects correlated features onto orthogonal eigenvectors of maximum variance; **Bagging / Random Forests** average parallel bootstrapped trees (cuts **Variance**), while **Gradient Boosting** trains sequential trees on residual errors (cuts **Bias**).',
    ],
    conceptSteps: [
      {
        title: '1. k-Fold Cross-Validation & L1 (Lasso) vs L2 (Ridge) Regularization',
        subtopics: [
          'k-Fold Cross-Validation Rotation',
          'Keeping Final Test Set Untouched',
          'L1 (Lasso) Sparse Penalty (λ * sum|w|)',
          'L2 (Ridge) Smooth Shrinkage (λ * sum(w^2))',
        ],
        analogy:
          '**L1 Lasso** acts like a ruthless minimalist shrinking clutter weights all the way to **`0.0`**, deleting useless columns automatically; **L2 Ridge** trims every weight gently without dropping correlated features.',
        explanation:
          'Never tune hyperparameters (`max_depth`, `alpha`) directly on your final Test set, or your test accuracy becomes optimistically biased. Instead, use **k-Fold Cross-Validation** (typically `k = 5` or `10`): slice the Training set into `k` folds, train on `k - 1` folds, validate on the remaining fold, and average across all `k` rotations. To prevent huge overfitted weights, add a **Regularization** penalty scaled by `λ`: **L1 (Lasso)** adds `λ * sum(|w_i|)`, whose sharp diamond constraint corners force weak weights to **exact zero** (built-in feature selection!), while **L2 (Ridge)** adds `λ * sum(w_i ** 2)`, whose circular contour smoothly shrinks correlated weights together without zeroing them out.',
        snippet: `w = [2.0, -3.0, 0.5]
lam = 0.1
l1_pen = lam * sum(abs(x) for x in w)
l2_pen = lam * sum(x * x for x in w)
print(f"L1={l1_pen:.2f}, L2={l2_pen:.2f}")`,
        examples: [
          {
            label: 'Normal: Comparing L1 vs L2 Penalties on Weight Vector',
            code: `weights = [3.0, -2.0, 0.1]
lam = 0.1
l1 = round(lam * sum(abs(w) for w in weights), 3)
l2 = round(lam * sum(w ** 2 for w in weights), 3)
print("L1 penalty:", l1, "| L2 penalty:", l2)`,
            expectedOutput: 'L1 penalty: 0.51 | L2 penalty: 1.301',
            whyItWorks: '`L2` squares larger weights (`3.0 ** 2 = 9.0`) so it penalizes outlier weights heavily while barely penalizing tiny weights (`0.1 ** 2 = 0.01`).',
          },
          {
            label: 'Edge/Trap: L1 Shrinks Tiny Noisy Weights to Exact Zero',
            code: `def soft_threshold(w, lam):
    if w > lam: return w - lam
    if w < -lam: return w + lam
    return 0.0

raw_w = [2.5, 0.08, -0.05, -1.8]
l1_w = [round(soft_threshold(w, 0.1), 2) for w in raw_w]
print("L1 pruned weights:", l1_w)`,
            expectedOutput: 'L1 pruned weights: [2.4, 0.0, 0.0, -1.7]',
            whyItWorks: 'Because L1 has constant slope `+-λ` near `0`, small noisy weights (`0.08`, `-0.05`) snap cleanly to `0.0` (sparse feature selection).',
          },
          {
            label: 'Real Mini-Scenario: Generating 5-Fold CV Train/Val Index Splits',
            code: `n = 10
k = 5
fold_sz = n // k
for fold in range(k):
    val_idx = list(range(fold * fold_sz, (fold + 1) * fold_sz))
    train_idx = [i for i in range(n) if i not in val_idx]
    if fold == 0:
        print("Fold 0 val:", val_idx, "| train len:", len(train_idx))`,
            expectedOutput: 'Fold 0 val: [0, 1] | train len: 8',
            whyItWorks: 'Each of the 5 rotations holds out a fresh 2-sample validation slice (`20%`) and trains on the remaining 8 samples (`80%`).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'k-Fold CV', meaning: 'Rotates validation slice k times across Training set before Test eval' },
          { symbol: 'L1 (Lasso)', meaning: 'Penalizes |w| -> forces irrelevant weights to exact 0' },
          { symbol: 'L2 (Ridge)', meaning: 'Penalizes `w ** 2` -> smooth shrinkage against multicollinearity' },
        ],
        rememberHook: 'L1 = diamond sparse (`w -> 0` feature selection); L2 = circle smooth shrinkage; never tune hyperparameters on Test!',
        checkQuestion: 'Why does L1 produce exact zeros while L2 shrinks weights smoothly, and why keep the Test set untouched during k-Fold CV? Ready for Topic 2?',
      },
      {
        title: '2. K-Means Clustering, Centroids & WCSS Inertia',
        subtopics: [
          'Assignment Step (argmin ||P - C||^2)',
          'Centroid Update Step (Cluster Mean)',
          'WCSS / Inertia Objective',
          'Elbow Method for Picking K',
          'Scaling Sensitivity & Spherical Assumption',
        ],
        analogy:
          'Imagine placing `K` pizza delivery hubs: every house orders from the closest hub (Assignment), then each hub relocates to the average `(mean_x, mean_y)` of its customers (Update)!',
        explanation:
          '**K-Means** is an unsupervised clustering algorithm that groups `n` unlabeled points around `K` centroids `C`. It alternates two steps until centroids stop moving: **Assignment** assigns each point `P[i]` to its closest centroid `j = argmin ||P[i] - C[j]||^2`, and **Update** moves each centroid `C[j]` to the arithmetic mean of points assigned to cluster `j`. Fit quality is measured by **WCSS (Inertia)** = `sum(||P_i - C_label||^2)`. Watch two classic traps: Inertia shrinks monotonically as `K` grows (reaching `0` when `K == n`), so use the **Elbow Method** rather than minimizing Inertia blindly — and ALWAYS scale features first so large-unit features don\'t dominate distance!',
        snippet: `import numpy as np
P = np.array([[0.0, 0.0], [2.0, 0.0], [10.0, 10.0]])
C = np.array([[0.0, 0.0], [9.0, 9.0]])
d2 = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)
labels = np.argmin(d2, axis=1)
print("Cluster assignments:", labels.tolist())  # [0, 0, 1]`,
        examples: [
          {
            label: 'Normal: One Assignment + Centroid Update Iteration',
            code: `import numpy as np

P = np.array([[0.0, 0.0], [2.0, 0.0], [10.0, 10.0]])
C = np.array([[0.0, 0.0], [9.0, 9.0]])
d2 = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)
labels = np.argmin(d2, axis=1)
new_C = np.array([P[labels == j].mean(axis=0) for j in range(2)])
print("Labels:", labels.tolist(), "| New centroids:", new_C.tolist())`,
            expectedOutput: 'Labels: [0, 0, 1] | New centroids: [[1.0, 0.0], [10.0, 10.0]]',
            whyItWorks: 'Points `(0,0)` and `(2,0)` attach to centroid `0`, pulling its new center to `(1,0)`, while `(10,10)` pulls centroid `1` to `(10,10)`.',
          },
          {
            label: 'Edge/Trap: Inertia Drops to Zero When K == N (Use Elbow Method!)',
            code: `pts = [0.0, 1.0, 10.0]
# K = 1 -> centroid at mean=3.67 -> high WCSS
# K = 3 -> every point is its own centroid -> WCSS = 0.0!
c1 = sum(pts) / len(pts)
wcss_k1 = round(sum((x - c1) ** 2 for x in pts), 2)
wcss_k3 = 0.0
print("K=1 WCSS:", wcss_k1, "| K=3 WCSS:", wcss_k3)`,
            expectedOutput: 'K=1 WCSS: 60.67 | K=3 WCSS: 0.0',
            whyItWorks: 'Minimizing WCSS directly would always pick `K = N` (`0.0` error, zero clustering!), which is why we look for the **Elbow** bend instead.',
          },
          {
            label: 'Real Mini-Scenario: Computing Cluster WCSS Inertia Cleanly',
            code: `pts = [(0, 0), (2, 0), (9, 10), (11, 10)]
centroids = [(1, 0), (10, 10)]
labels = [0, 0, 1, 1]
wcss = sum((x - centroids[l][0]) ** 2 + (y - centroids[l][1]) ** 2 for (x, y), l in zip(pts, labels))
print("Total WCSS / Inertia:", wcss)`,
            expectedOutput: 'Total WCSS / Inertia: 4',
            whyItWorks: 'Summing squared Euclidean distances from all 4 points to their assigned centroids gives `1 + 1 + 1 + 1 = 4`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'P[:, None] - C[None, :]', meaning: 'NumPy broadcasting computing all (N x K) pairwise differences cleanly' },
          { symbol: 'WCSS / Inertia', meaning: 'Sum of squared distances from every point to its assigned centroid' },
          { symbol: 'Elbow Method', meaning: 'Plot Inertia vs K and pick the bend where gains flatten sharply' },
        ],
        rememberHook: 'K-Means assumes roughly spherical clusters, breaks without feature scaling, and uses the Elbow Method (NOT `min(WCSS)`) to pick `K`!',
        checkQuestion: 'Why does `WCSS` always drop to `0` when `K == N`, and why must features be scaled before running K-Means? Ready for Topic 3?',
      },
      {
        title: '3. PCA (Principal Component Analysis) & Dimensionality Reduction',
        subtopics: [
          'Centering Features (X - X.mean(axis=0))',
          'Covariance Matrix Σ = (X^T X) / (n - 1)',
          'Eigenvalues & Orthogonal Eigenvectors',
          'Explained Variance Ratio (λ_i / sum(λ))',
          'Projecting Onto Top-k Components',
        ],
        analogy:
          'Photographing a 3D fish from its broadest side keeps maximum shape information in 2D — **PCA** rotates axes to find the orthogonal directions with largest variance!',
        explanation:
          '**PCA** compresses `d` correlated features into `k` uncorrelated **Principal Components** while retaining maximum variance. First, **center** (and usually standardize!) the data (`Xc = X - X.mean(axis=0)`) so large-scale columns cannot dominate PC1. Second, compute the symmetric **Covariance Matrix** (`np.cov(Xc, rowvar=False)`). Third, compute eigenvalues and orthogonal eigenvectors via `np.linalg.eigh(cov)` and sort descending by eigenvalue `λ_i`. Each ratio `λ_i / sum(λ)` measures the fraction of total variance captured by component `i`. Finally, project `Xc @ top_k_eigenvectors` to reduce dimensionality cleanly.',
        snippet: `import numpy as np
X = np.array([[1.0, 2.0], [2.0, 4.0], [3.0, 6.0]])
Xc = X - X.mean(axis=0)
cov = np.cov(Xc, rowvar=False)
evals, _ = np.linalg.eigh(cov)
evals = np.sort(evals)[::-1]
print("Top PC variance share:", round(float(evals[0] / evals.sum()), 3))  # 1.0!`,
        examples: [
          {
            label: 'Normal: Explained Variance Ratio on Perfectly Collinear Columns',
            code: `import numpy as np

X = np.array([[1.0, 2.0], [2.0, 4.0], [3.0, 6.0]])  # col2 == 2 * col1!
Xc = X - X.mean(axis=0)
evals, _ = np.linalg.eigh(np.cov(Xc, rowvar=False))
evals = np.sort(evals)[::-1]
ratio = evals / evals.sum()
print("PC1 share:", round(float(ratio[0]), 3), "| PC2 share:", round(float(ratio[1]), 3))`,
            expectedOutput: 'PC1 share: 1.0 | PC2 share: 0.0',
            whyItWorks: 'Because `col2 = 2 * col1`, all data lies on one 1D line, so PC1 captures `100%` of variance and PC2 captures `0%`.',
          },
          {
            label: 'Edge/Trap: Forgetting to Scale Different Units Hijacks PC1',
            code: `import numpy as np

# Age in [20..30], Income in [50000..90000]:
X = np.array([[20.0, 50000.0], [25.0, 70000.0], [30.0, 90000.0]])
raw_var = np.var(X, axis=0)
X_std = (X - X.mean(axis=0)) / X.std(axis=0)
std_var = np.var(X_std, axis=0)
print("Raw vars:", raw_var.tolist(), "| Standardized vars:", np.round(std_var, 1).tolist())`,
            expectedOutput: 'Raw vars: [16.666666666666668, 266666666.66666666] | Standardized vars: [1.0, 1.0]',
            whyItWorks: 'Without standardization, Income variance (`2.67e8`) completely eclipses Age variance (`16.7`), forcing PC1 to ignore Age.',
          },
          {
            label: 'Real Mini-Scenario: Projecting 2D Points Onto 1D Principal Axis',
            code: `import numpy as np

X = np.array([[1.0, 2.0], [2.0, 4.0], [3.0, 6.0]])
Xc = X - X.mean(axis=0)
evals, evecs = np.linalg.eigh(np.cov(Xc, rowvar=False))
pc1 = evecs[:, np.argmax(evals)]
proj_1d = Xc @ pc1
print("1D coordinates:", np.round(proj_1d, 3).tolist())`,
            expectedOutput: '1D coordinates: [-2.236, 0.0, 2.236]',
            whyItWorks: 'Multiplying centered `Xc` by the top eigenvector `pc1 = [1/sqrt(5), 2/sqrt(5)]` maps `(-1,-2), (0,0), (1,2)` cleanly to `[-sqrt(5), 0, +sqrt(5)]`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Centering (X - mean)', meaning: 'Mandatory Step 1 before computing Covariance / PCA' },
          { symbol: 'Eigenvalues (λ)', meaning: 'Variance captured along each orthogonal Principal Component' },
          { symbol: 'Xc @ pc_top_k', meaning: 'Projects d-dimensional centered points down to k dimensions' },
        ],
        rememberHook: 'ALWAYS center and scale features before PCA so large-unit columns do not hijack PC1!',
        checkQuestion: 'Why must you center (and usually standardize) features before PCA, and what does `λ_1 / sum(λ)` tell you? Ready for Topic 4?',
      },
      {
        title: '4. Ensemble Learning: Bagging (Random Forest) vs Boosting (XGBoost)',
        subtopics: [
          'Bootstrap Sampling (~63.2% Unique Rows)',
          'Bagging & Random Forest Feature Subsets',
          'Reducing Variance via Parallel Averaging',
          'Boosting (AdaBoost / Gradient Boosting / XGBoost)',
          'Reducing Bias via Sequential Residual Fitting',
        ],
        analogy:
          '**Random Forest** builds 100 deep independent trees on random subsamples + feature subsets and averages votes (**Variance killer**); **Gradient Boosting** trains tiny shallow trees sequentially where each tree fixes prior errors (**Bias killer**)!',
        explanation:
          'A single deep Decision Tree suffers from **High Variance**: nudging a few rows can flip the whole tree. **Bagging (Bootstrap Aggregating)** draws `N` rows **with replacement** (`~63.2%` unique rows per sample, leaving `~36.8%` Out-of-Bag!) and trains independent trees **in parallel**, averaging their predictions to slash **Variance**. **Random Forests** strengthen Bagging by considering only a random subset of features at every split so dominant features cannot make all trees identical. By contrast, **Boosting (AdaBoost, Gradient Boosting, XGBoost, LightGBM)** trains shallow trees **sequentially**, fitting each new tree to the previous ensemble\'s residual errors to systematically crush **Bias**!',
        snippet: `ensembles = {
    "Bagging / RandomForest": "Parallel trees on bootstrap samples + random feature subset -> reduces VARIANCE",
    "Boosting / XGBoost": "Sequential trees fitting prior residual errors -> reduces BIAS",
}
print(ensembles["Bagging / RandomForest"])`,
        examples: [
          {
            label: 'Normal: Averaging Independent Noisy Predictors Cuts Variance',
            code: `preds = [9.0, 11.0, 10.5, 9.5]  # 4 independent bootstrapped trees, true=10.0
bagged = sum(preds) / len(preds)
print("Individual errors:", [abs(p - 10.0) for p in preds], "| Bagged error:", abs(bagged - 10.0))`,
            expectedOutput: 'Individual errors: [1.0, 1.0, 0.5, 0.5] | Bagged error: 0.0',
            whyItWorks: 'Averaging independent noisy predictions cancels out opposite variance errors, stabilizing the final output.',
          },
          {
            label: 'Edge/Trap: Out-of-Bag (~36.8%) Rows in Bootstrap Sampling',
            code: `import math

# Probability a row is NEVER picked in N draws with replacement: (1 - 1/N)^N -> 1/e
n = 1000
oob_fraction = (1 - 1 / n) ** n
print(f"Expected OOB ~ {1/math.e:.3f} | N={n} gives {oob_fraction:.3f}")`,
            expectedOutput: 'Expected OOB ~ 0.368 | N=1000 gives 0.368',
            whyItWorks: 'Each bootstrap tree skips roughly `36.8%` of rows, giving Random Forests a free built-in Out-of-Bag validation set!',
          },
          {
            label: 'Real Mini-Scenario: Sequential Residual Fitting in Gradient Boosting',
            code: `y_true = [10.0, 20.0, 30.0]
pred = [20.0, 20.0, 20.0]           # Base prediction = mean(y)
lr = 0.5
residuals = [yt - p for yt, p in zip(y_true, pred)]   # [-10, 0, +10]
# Tree 1 fits residuals; update pred += lr * tree1_pred:
pred = [p + lr * r for p, r in zip(pred, residuals)]
print("Residuals:", residuals, "| Updated preds:", pred)`,
            expectedOutput: 'Residuals: [-10.0, 0.0, 10.0] | Updated preds: [15.0, 20.0, 25.0]',
            whyItWorks: 'Each boosting round predicts the remaining residuals `(y - pred)` and nudges `pred` closer to `y_true` weighted by learning rate `lr`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Bootstrap Sample', meaning: 'Sampling N rows WITH replacement (~63.2% unique rows per tree)' },
          { symbol: 'Random Forest', meaning: 'Bagging + random subset of features at every split (parallel)' },
          { symbol: 'Gradient Boosting', meaning: 'Sequential additive trees minimizing residual loss gradients' },
        ],
        rememberHook: 'Bagging / Random Forest = **Parallel**, cuts **Variance**; Boosting / XGBoost = **Sequential**, cuts **Bias**!',
        checkQuestion: 'Why does Random Forest sample a random subset of features at each split instead of just bootstrapping rows, and how does Boosting reduce Bias sequentially? Ready for Memory Trace & Lab 51?',
      },
    ],
    memoryHooks: [
      { question: 'How do **L1 (Lasso)** and **L2 (Ridge)** behave differently on redundant weights?', answer: 'L1 drives weak weights to exact `0.0` (sparse feature selection); L2 shrinks weights smoothly toward zero without eliminating them.' },
      { question: 'Contrast **Random Forest** vs **Gradient Boosting**.', answer: 'Random Forest builds independent bootstrapped trees in **parallel** to reduce **Variance**; Boosting builds **sequential** trees correcting prior residuals to reduce **Bias**.' },
      { question: 'Why does naive K-Means Inertia NOT pick the optimal K directly by minimizing WCSS?', answer: 'Inertia strictly decreases as K increases (reaching `0` when `K == N`), so we inspect the Elbow curve instead.' },
    ],
    predictBeforeRun: {
      prompt: 'For 2D points `(0,0)` and `(4,0)` assigned to Cluster 0 alongside current centroid `(10,10)`, what is the updated centroid `new_C[0]`?',
      brokenCode: `# Assigned points in cluster 0: [(0, 0), (4, 0)], previous centroid = (10, 10)`,
      fixedCode: '(2.0, 0.0) — the mean of assigned points only!',
      options: ['(4.67, 3.33)', '(2.0, 0.0)', '(10.0, 10.0)', '(4.0, 0.0)'],
      correctIndex: 1,
      explanation: 'During the **Update** step, the old centroid position is discarded (unless a cluster receives ZERO points) and `new_C[0]` moves directly to the mean of its assigned points: `((0+4)/2, (0+0)/2) = (2.0, 0.0)`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'E-Step (Assign): Compute `(N x K)` squared Euclidean distances via broadcasting and assign each point via `np.argmin(..., axis=1)`.',
        codeExcerpt: 'labels = np.argmin(dists_sq, axis=1)',
        cells: [
          { id: 'lbl', name: 'labels', type: 'ndarray', value: '[0, 0, 1, 1]', address: '0xH200', region: 'heap', note: 'Nearest cluster index' },
        ],
      },
      {
        step: 2,
        line: 9,
        caption: 'M-Step (Update & Inertia): Mean of each cluster shifts centroids cleanly; WCSS sums squared distances to new centroids.',
        codeExcerpt: 'inertia = sum(||P[i] - new_C[labels[i]]||^2)',
        cells: [
          { id: 'inrt', name: 'WCSS Inertia', type: 'float', value: '2.00', address: '0xH240', region: 'stack', note: 'Tight cluster dispersion' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the NumPy K-Means single update step lines cleanly:',
      lines: [
        'dists_sq = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)',
        'labels = np.argmin(dists_sq, axis=1)',
        'new_C = np.array([P[labels == j].mean(axis=0) if np.any(labels == j) else C[j] for j in range(k)])',
        'inertia = float(np.sum((P - new_C[labels]) ** 2))',
      ],
      correctOrder: [0, 1, 2, 3],
      hint: 'Pairwise squared distances -> argmin labels -> mean update per cluster (guarding empty clusters) -> WCSS inertia.',
    },
    challenge: {
      title: 'ML Lab 2: Vectorized K-Means Assignment, Update & WCSS Inertia',
      prompt:
        'Implement one complete K-Means Assignment + Centroid Update + Inertia evaluation in NumPy:\n- Line 1: integers `n k`\n- Next `n` lines: `x y` float coordinates of points `P`\n- Next `k` lines: `cx cy` float coordinates of initial centroids `C`\nSteps:\n1. Compute squared Euclidean distance from each point `P[i]` to each centroid `C[j]` and assign `labels = np.argmin(dists_sq, axis=1)`.\n2. Update each centroid `j` (`0..k-1`): mean of points assigned to `j` (if a cluster receives 0 points, keep `C[j]` unchanged!).\n3. Compute updated WCSS inertia `sum(||P[i] - new_C[labels[i]]||^2)`.\nPrint:\n- Line 1: `labels=` + space-separated integer labels (e.g. `labels=0 0 1 1`)\n- Next `k` lines: `c<j>=<x:.2f>,<y:.2f>`\n- Final line: `inertia=<float:.2f>`',
      starterFiles: {
        'main.py': `import numpy as np

n, k = map(int, input().split())
P = np.array([list(map(float, input().split())) for _ in range(n)])
C = np.array([list(map(float, input().split())) for _ in range(k)])

# TODO: compute pairwise squared distances -> labels = np.argmin(..., axis=1)
# TODO: update new_C per cluster (guarding empty clusters!), then compute inertia
# TODO: print labels=..., c<j>=..., inertia=...
`,
      },
      solutionCode: `import numpy as np

n, k = map(int, input().split())
P = np.array([list(map(float, input().split())) for _ in range(n)])
C = np.array([list(map(float, input().split())) for _ in range(k)])

dists_sq = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)
labels = np.argmin(dists_sq, axis=1)

new_C = np.array([
    P[labels == j].mean(axis=0) if np.any(labels == j) else C[j]
    for j in range(k)
])
inertia = float(np.sum((P - new_C[labels]) ** 2))

print("labels=" + " ".join(str(int(x)) for x in labels))
for j in range(k):
    print(f"c{j}={new_C[j, 0]:.2f},{new_C[j, 1]:.2f}")
print(f"inertia={inertia:.2f}")
`,
      testCases: [
        {
          id: 'tc-51-1',
          tier: 'basic',
          label: 'Two separated 2D point clusters converge cleanly',
          stdin: '4 2\n0 0\n2 0\n10 10\n12 10\n1 1\n11 11\n',
          expectedStdout: 'labels=0 0 1 1\nc0=1.00,0.00\nc1=11.00,10.00\ninertia=4.00',
        },
        {
          id: 'tc-51-2',
          tier: 'edge',
          label: 'Empty cluster gracefully keeps original centroid instead of NaN',
          stdin: '2 2\n0 0\n0 2\n0 1\n100 100\n',
          expectedStdout: 'labels=0 0\nc0=0.00,1.00\nc1=100.00,100.00\ninertia=2.00',
        },
        {
          id: 'tc-51-3',
          tier: 'stress',
          label: 'Three clusters with fractional mean coordinates',
          stdin: '4 3\n0 0\n3 0\n0 3\n10 10\n0 0\n10 10\n50 50\n',
          expectedStdout: 'labels=0 0 0 1\nc0=1.00,1.00\nc1=10.00,10.00\nc2=50.00,50.00\ninertia=12.00',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Clustering, Regularization & CV Traps',
      context: 'Select ALL buggy lines/claims below.',
      lines: [
        '# A: Tune k-Fold CV alpha using y_test so we pick the highest test accuracy before final report.',
        'means = np.array([P[labels == j].mean(axis=0) for j in range(k)])  # what if 0 points in j?',
        '# C: L1 Lasso drives noisy coefficients toward exact 0, performing automatic feature selection.',
        '# D: Random Forest trains trees sequentially to minimize residual errors like XGBoost.',
      ],
      acceptedLines: [0, 1, 3],
      explanation:
        'Line 1 leaks `y_test` during hyperparameter tuning (CV MUST run inside Training data only!). Line 2 produces `NaN` warnings/values whenever a K-Means cluster gets zero points (`if np.any(labels == j)` guard needed!). Line 4 swaps Bagging vs Boosting: Random Forest runs **parallel** bootstrapped trees to cut Variance, whereas Gradient Boosting/XGBoost runs sequentially!',
      fixSnippet: `# Guard empty clusters & keep X_test/y_test locked until final evaluation!`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain $k$-Fold Cross-Validation, L1 vs L2 regularization, the 2-step K-Means loop (plus Inertia/Elbow), and Random Forest vs Gradient Boosting.',
      rubricKeywords: ['fold', 'l1', 'l2', 'centroid', 'inertia', 'variance'],
      sampleChecklist: [
        'k-Fold rotates validation splits inside training data without touching the test set.',
        'L1 drives weights to 0 for feature selection; L2 shrinks all weights smoothly.',
        'K-Means alternates assignment & centroid mean update minimizing WCSS inertia.',
        'Random Forest bags parallel trees (cuts variance); Boosting stacks sequential residual learners (cuts bias).',
      ],
    },
    drawers: {
      oaPatterns: [
        'Interview Classic: "What happens if K-Means features are unscaled (Age 20..60 vs Income 20k..200k)?" Euclidean distance ignores Age completely — ALWAYS standardize features before K-Means or PCA!',
      ],
      underTheHood: [
        '**K-Means++** improves vanilla random initialization by picking subsequent centroids with probability proportional to $D(x)^2$ (squared distance to nearest existing centroid), avoiding bad local minima.',
      ],
    },
  },
];
