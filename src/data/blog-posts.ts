export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: number;
  featured: boolean;
  image?: string;
}

export const blogCategories = [
  "All",
  "Preventive Care",
  "Nutrition",
  "Lifestyle",
  "Medical Tips",
  "Women's Health",
  "Heart Health",
] as const;

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "10 Essential Health Screenings Every Adult Should Get Annually",
    slug: "essential-health-screenings-adults",
    excerpt:
      "Preventive health screenings can detect conditions early when they're most treatable. Learn which tests you should prioritize based on your age and risk factors.",
    content: `Regular health screenings are the cornerstone of preventive medicine. Many serious conditions, including heart disease, diabetes, and certain cancers, can be detected early through routine testing — often before symptoms appear.

## Why Preventive Screenings Matter

Early detection dramatically improves treatment outcomes. For example, type 2 diabetes caught in the prediabetic stage can often be reversed with lifestyle changes alone, eliminating the need for medication entirely.

## The Essential 10

### 1. Complete Blood Count (CBC)
A CBC measures your red and white blood cells, hemoglobin, and platelets, revealing conditions like anemia, infections, and blood disorders.

### 2. Blood Sugar (Fasting Glucose & HbA1c)
Fasting glucose and HbA1c tests screen for diabetes and prediabetes. Adults over 35 should test annually.

### 3. Lipid Profile
Cholesterol and triglyceride levels are key indicators of cardiovascular risk. High LDL cholesterol is a silent risk factor for heart attacks.

### 4. Thyroid Function (TSH)
Thyroid disorders are common and often missed. A simple TSH test can detect both hyperthyroidism and hypothyroidism.

### 5. Blood Pressure
High blood pressure (hypertension) affects 1 in 3 adults and significantly increases the risk of stroke and heart disease.

### 6. Kidney Function (Creatinine & eGFR)
Early kidney disease has no symptoms. Regular kidney function tests are especially important for those with diabetes or hypertension.

### 7. Liver Function (LFT)
Liver function tests detect conditions like fatty liver disease, hepatitis, and alcohol-related liver damage.

### 8. Vitamin D & B12 Levels
Deficiencies in these essential vitamins are widespread and can cause fatigue, bone weakness, and neurological issues.

### 9. ECG (Electrocardiogram)
A baseline ECG helps detect heart rhythm irregularities and can reveal early signs of heart disease.

### 10. Eye Examination
Annual eye exams detect not only vision problems but also systemic conditions like diabetes and hypertension.

## When to Start Screening

- **Age 20–30**: Baseline tests, focus on blood sugar, lipids, and blood pressure
- **Age 30–40**: Add thyroid, vitamin levels, and ECG
- **Age 40–50**: Include cancer screenings, detailed cardiac evaluation
- **Age 50+**: Comprehensive screening including colonoscopy, bone density

## Take Action

Don't wait for symptoms to appear. Schedule your annual health checkup today. At Clinica, our comprehensive health packages are designed to cover all essential screenings in a single, convenient visit.`,
    category: "Preventive Care",
    author: "Dr. Aisha Sharma",
    authorRole: "Head of General Medicine",
    date: "2024-12-10",
    readTime: 6,
    featured: true,
    image: "/gallery/laboratory.png",
  },
  {
    id: "blog-2",
    title: "Heart-Healthy Diet: Foods That Protect Your Cardiovascular System",
    slug: "heart-healthy-diet-foods",
    excerpt:
      "Discover the scientifically backed foods that strengthen your heart, lower cholesterol, and reduce inflammation. Your diet is your best medicine.",
    content: `Your heart beats over 100,000 times a day, pumping blood through 60,000 miles of blood vessels. What you eat directly affects how efficiently this remarkable organ functions.

## The Foundation of Heart Health

A heart-healthy diet isn't about restriction — it's about choosing foods that actively protect and nourish your cardiovascular system.

## Top Heart-Healthy Foods

### Fatty Fish (Salmon, Mackerel, Sardines)
Rich in omega-3 fatty acids, which reduce inflammation, lower triglycerides, and decrease the risk of abnormal heart rhythms. Aim for 2-3 servings per week.

### Leafy Greens (Spinach, Kale, Methi)
High in nitrates that naturally lower blood pressure, and rich in vitamin K which protects arteries. Include a serving of greens in every meal.

### Whole Grains (Oats, Brown Rice, Ragi)
Fiber-rich whole grains lower LDL cholesterol and improve blood vessel function. Replace refined grains with whole grains at every opportunity.

### Berries and Fruits
Antioxidant-rich fruits, especially berries, reduce oxidative stress and inflammation — two key drivers of heart disease.

### Nuts and Seeds (Almonds, Walnuts, Flaxseeds)
A daily handful of nuts can reduce LDL cholesterol by up to 10%. Walnuts are particularly beneficial for heart health.

### Olive Oil
Extra virgin olive oil is rich in monounsaturated fats and polyphenols that reduce inflammation and improve cholesterol levels.

### Legumes (Dal, Rajma, Chana)
Legumes are an excellent plant-based protein source with high fiber and minerals that support heart function.

## Foods to Limit

- **Processed meats**: High in sodium and preservatives
- **Trans fats**: Found in packaged snacks and fried foods
- **Excess sugar**: Increases triglycerides and inflammation
- **Excess salt**: Raises blood pressure

## The Indian Heart-Healthy Plate

Build your meals around this principle:
- ½ plate: Vegetables and fruits
- ¼ plate: Whole grains (roti, brown rice)
- ¼ plate: Lean protein (fish, dal, chicken)
- 1 tbsp: Healthy fat (olive oil, ghee in moderation)

## Consult Your Cardiologist

If you have existing heart conditions or risk factors, consult our cardiology team for personalized dietary guidance. At Clinica, our approach combines medical expertise with practical nutrition counseling.`,
    category: "Nutrition",
    author: "Dr. Arjun Kapoor",
    authorRole: "Senior Cardiologist",
    date: "2024-11-28",
    readTime: 5,
    featured: false,
    image: "/gallery/elder-garden.png",
  },
  {
    id: "blog-3",
    title: "Managing Diabetes: A Complete Guide to Living Well",
    slug: "managing-diabetes-complete-guide",
    excerpt:
      "Living with diabetes doesn't mean giving up the life you love. Learn practical strategies for blood sugar management, diet, exercise, and complication prevention.",
    content: `Diabetes affects over 77 million Indians, making it one of the country's most significant health challenges. But with the right knowledge and management, people with diabetes can lead full, active, and healthy lives.

## Understanding Your Numbers

### Key Metrics
- **Fasting blood sugar**: Target below 110 mg/dL
- **Post-meal blood sugar**: Target below 140 mg/dL at 2 hours
- **HbA1c**: Target below 7% for most adults
- **Blood pressure**: Target below 130/80 mmHg

### Self-Monitoring
Regular blood sugar monitoring helps you understand how food, exercise, stress, and medication affect your glucose levels. Modern continuous glucose monitors (CGMs) provide real-time data without finger pricks.

## Dietary Management

### The Plate Method
- ½ plate: Non-starchy vegetables (salads, green vegetables)
- ¼ plate: Lean protein (fish, chicken, paneer, tofu, dal)
- ¼ plate: Complex carbohydrates (whole wheat roti, brown rice)

### Key Principles
1. **Eat at regular intervals** — Don't skip meals
2. **Choose low glycemic index foods** — They cause slower blood sugar rises
3. **Control portion sizes** — Use smaller plates
4. **Limit refined carbohydrates** — White rice, maida, sugar
5. **Include fiber** — Vegetables, whole grains, legumes

## Exercise and Diabetes

Physical activity is as powerful as medication for blood sugar control.

- **Aim for**: 150 minutes of moderate exercise per week
- **Best types**: Brisk walking, swimming, cycling, yoga
- **Timing**: Exercise 30–60 minutes after meals for best glucose reduction
- **Safety**: Always carry a fast-acting sugar source during exercise

## Preventing Complications

The biggest risk with diabetes is its long-term complications:
- **Eyes**: Annual retinal screening
- **Kidneys**: Urine and blood tests every 6 months
- **Feet**: Daily inspection, annual professional foot exam
- **Heart**: Regular cardiac screening
- **Nerves**: Report any numbness or tingling immediately

## When to Seek Help

Visit your diabetologist if:
- Blood sugars are consistently above target
- You experience frequent low blood sugars
- You notice any new symptoms (vision changes, foot problems, chest pain)
- You need help adjusting your medication or insulin

At Clinica, our diabetology team provides comprehensive diabetes management including CGM, insulin pump therapy, diet counseling, and complication screening.`,
    category: "Medical Tips",
    author: "Dr. Aisha Sharma",
    authorRole: "Head of General Medicine",
    date: "2024-11-15",
    readTime: 7,
    featured: false,
    image: "/gallery/reception-lobby.png",
  },
  {
    id: "blog-4",
    title: "Women's Health: Essential Screenings at Every Age",
    slug: "womens-health-screenings-every-age",
    excerpt:
      "A woman's healthcare needs evolve through different life stages. Here's your comprehensive guide to the screenings and checkups you need at every decade.",
    content: `Women's health needs are unique and change significantly from adolescence through menopause and beyond. Understanding which screenings are important at each stage empowers you to take charge of your health proactively.

## In Your 20s: Building the Foundation

### Essential Screenings
- **Pap smear**: Starting at age 21, every 3 years
- **Breast self-examination**: Monthly
- **Blood pressure**: Every visit
- **BMI and weight**: Annual
- **STI screening**: As recommended by your doctor
- **Complete blood count**: Annual

### Focus Areas
- Establishing healthy habits
- Reproductive health awareness
- Mental health screening
- HPV vaccination (if not completed earlier)

## In Your 30s: Prevention and Planning

### Essential Screenings
- **Pap smear + HPV co-testing**: Every 5 years
- **Thyroid function**: Every 2-3 years
- **Blood sugar and lipids**: Every 3 years
- **Vitamin D and B12**: Annual
- **Breast examination**: Annual clinical exam

### Focus Areas
- Pregnancy planning and prenatal care
- Thyroid monitoring
- Bone health (calcium and vitamin D)
- Skin checks for moles and changes

## In Your 40s: Increased Vigilance

### Essential Screenings
- **Mammography**: Annual starting at age 40
- **Blood sugar (HbA1c)**: Annual
- **Lipid profile**: Annual
- **Eye examination**: Every 2 years
- **Bone density baseline**: If risk factors present

### Focus Areas
- Breast cancer screening
- Perimenopause management
- Heart health awareness
- Colon cancer screening discussion

## In Your 50s and Beyond: Comprehensive Care

### Essential Screenings
- **Mammography**: Annual
- **Colonoscopy**: Every 10 years
- **Bone density (DEXA scan)**: Every 2 years
- **Comprehensive metabolic panel**: Annual
- **Cardiac evaluation**: Annual ECG

### Focus Areas
- Menopause management
- Osteoporosis prevention
- Heart disease prevention
- Cognitive health
- Cancer screening

## At Clinica

Our Women's Wellness programs are designed for each life stage. Dr. Sneha Reddy and our gynecology team provide personalized screening schedules, preventive care, and support through every phase of your health journey.`,
    category: "Women's Health",
    author: "Dr. Sneha Reddy",
    authorRole: "Senior Gynecologist",
    date: "2024-10-20",
    readTime: 6,
    featured: false,
    image: "/gallery/patient-room.png",
  },
  {
    id: "blog-5",
    title: "The Science of Sleep: How Rest Affects Every System in Your Body",
    slug: "science-of-sleep-body-health",
    excerpt:
      "Sleep isn't a luxury — it's a biological necessity. Discover how quality sleep impacts your immunity, heart, brain, weight, and mental health.",
    content: `We spend roughly one-third of our lives sleeping, yet many of us treat sleep as the first thing to sacrifice when life gets busy. Science tells us this is a dangerous trade-off.

## Why Sleep Matters

During sleep, your body performs critical maintenance:
- **Brain**: Clears toxic waste proteins, consolidates memories
- **Immune system**: Produces infection-fighting cytokines
- **Heart**: Repairs blood vessels, regulates blood pressure
- **Hormones**: Balances insulin, cortisol, growth hormone, and appetite hormones
- **Muscles**: Repairs tissue, builds strength

## How Much Sleep Do You Need?

| Age Group | Recommended |
|-----------|-------------|
| Teenagers (13-18) | 8-10 hours |
| Adults (18-60) | 7-9 hours |
| Older Adults (60+) | 7-8 hours |

## The Consequences of Poor Sleep

### Short-term
- Impaired concentration and memory
- Mood swings and irritability
- Weakened immunity
- Increased accident risk
- Poor decision-making

### Long-term
- 48% increased risk of heart disease
- 3x higher risk of type 2 diabetes
- Increased risk of obesity
- Higher rates of depression and anxiety
- Accelerated aging

## Sleep Hygiene: 10 Evidence-Based Tips

1. **Consistent schedule**: Same bedtime and wake time, even on weekends
2. **Cool room**: Keep bedroom temperature at 18-20°C
3. **Dark environment**: Use blackout curtains or a sleep mask
4. **No screens**: Avoid blue light 1 hour before bed
5. **Limit caffeine**: No coffee or tea after 2 PM
6. **Exercise early**: Complete vigorous exercise at least 4 hours before bed
7. **Light dinner**: Eat your last meal 2-3 hours before sleep
8. **Wind-down routine**: Reading, gentle stretching, or meditation
9. **Limit naps**: If needed, keep them under 20 minutes before 3 PM
10. **Reserve the bed**: Use your bed only for sleep (not work or scrolling)

## When to See a Doctor

Consult a physician if you experience:
- Difficulty falling or staying asleep for more than 3 weeks
- Loud snoring with breathing pauses (possible sleep apnea)
- Excessive daytime sleepiness despite adequate sleep hours
- Restless legs or periodic limb movements

At Clinica, we take sleep health seriously. Our physicians can evaluate sleep disorders and refer you for sleep studies when needed.`,
    category: "Lifestyle",
    author: "Dr. Aisha Sharma",
    authorRole: "Head of General Medicine",
    date: "2024-10-05",
    readTime: 5,
    featured: false,
    image: "/gallery/hospital-corridor.png",
  },
  {
    id: "blog-6",
    title: "Understanding Heart Attacks: Warning Signs You Should Never Ignore",
    slug: "heart-attack-warning-signs",
    excerpt:
      "Every minute counts during a heart attack. Learn to recognize the early warning signs — some of which appear days or weeks before the event.",
    content: `Heart disease remains the leading cause of death globally, yet many heart attacks could be survived or even prevented with early recognition of warning signs and prompt medical action.

## What Happens During a Heart Attack

A heart attack (myocardial infarction) occurs when blood flow to a section of the heart muscle is blocked, usually by a blood clot in a coronary artery. Without blood flow, the heart muscle begins to die. The faster blood flow is restored, the less damage occurs.

## Classic Warning Signs

### During a Heart Attack
- **Chest pain or pressure**: Feels like squeezing, fullness, or a heavy weight. Lasts more than a few minutes or comes and goes
- **Arm pain**: Pain or discomfort in one or both arms, often the left
- **Shortness of breath**: With or without chest pain
- **Cold sweat**: Sudden, unexplained sweating
- **Nausea or vomiting**: Often mistaken for indigestion
- **Jaw or neck pain**: Particularly in women
- **Lightheadedness**: Feeling faint or dizzy

### Early Warning Signs (Days to Weeks Before)
- Unusual fatigue lasting several days
- Sleep disturbances
- Anxiety or a sense of impending doom
- Mild chest discomfort that comes and goes
- Shortness of breath with normal activities
- Indigestion-like symptoms

## Women and Heart Attacks

Women are more likely to experience atypical symptoms:
- Extreme fatigue
- Nausea and vomiting
- Back or jaw pain
- Shortness of breath without chest pain
- Dizziness

These atypical symptoms often lead to delayed diagnosis in women.

## What to Do

1. **Call emergency services immediately**: In India, call 108 or your hospital's emergency number
2. **Chew an aspirin**: If not allergic, chew a 325mg aspirin
3. **Stay calm**: Sit or lie down in a comfortable position
4. **Don't drive yourself**: Wait for the ambulance or have someone drive you
5. **CPR**: If the person becomes unconscious and stops breathing, begin chest compressions

## Prevention

- Regular cardiac screening after age 40
- Control blood pressure and cholesterol
- Manage diabetes
- Quit smoking
- Exercise regularly
- Maintain a healthy weight
- Manage stress

At Clinica, our emergency department is equipped with advanced cardiac life support and our catheterization lab can perform emergency angioplasty 24/7. Call our emergency line at +91-98765-43211 for any cardiac emergency.`,
    category: "Heart Health",
    author: "Dr. Arjun Kapoor",
    authorRole: "Senior Cardiologist",
    date: "2024-09-15",
    readTime: 6,
    featured: false,
    image: "/gallery/operation-theatre.png",
  },
];
