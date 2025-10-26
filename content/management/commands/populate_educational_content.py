from django.core.management.base import BaseCommand
from django.utils.text import slugify
from content.models import ResourceCategory, EducationalResource
from django.utils import timezone

class Command(BaseCommand):
    help = 'Populate initial educational content and categories'

    def handle(self, *args, **options):
        self.stdout.write('Creating resource categories...')
        
        # Create main categories
        categories_data = [
            {
                'name': 'Cancer Basics',
                'description': 'Fundamental information about cancer, types, and general knowledge',
                'icon': 'book-open',
                'color': 'blue',
                'sort_order': 1,
                'subcategories': [
                    {'name': 'What is Cancer?', 'description': 'Understanding cancer fundamentals'},
                    {'name': 'Cancer Types', 'description': 'Information about different cancer types'},
                    {'name': 'Risk Factors', 'description': 'Understanding cancer risk factors'},
                ]
            },
            {
                'name': 'Treatment Information',
                'description': 'Information about cancer treatments and therapies',
                'icon': 'heart-pulse',
                'color': 'red',
                'sort_order': 2,
                'subcategories': [
                    {'name': 'Chemotherapy', 'description': 'Understanding chemotherapy treatment'},
                    {'name': 'Radiation Therapy', 'description': 'Information about radiation treatment'},
                    {'name': 'Surgery', 'description': 'Surgical treatment options'},
                    {'name': 'Immunotherapy', 'description': 'Modern immunotherapy approaches'},
                ]
            },
            {
                'name': 'Living with Cancer',
                'description': 'Practical guidance for daily life with cancer',
                'icon': 'users',
                'color': 'green',
                'sort_order': 3,
                'subcategories': [
                    {'name': 'Managing Side Effects', 'description': 'Dealing with treatment side effects'},
                    {'name': 'Nutrition & Diet', 'description': 'Healthy eating during cancer treatment'},
                    {'name': 'Exercise & Wellness', 'description': 'Staying active and healthy'},
                    {'name': 'Mental Health', 'description': 'Emotional and psychological support'},
                ]
            },
            {
                'name': 'Support & Resources',
                'description': 'Support systems and helpful resources',
                'icon': 'heart',
                'color': 'purple',
                'sort_order': 4,
                'subcategories': [
                    {'name': 'Family Support', 'description': 'Supporting family members'},
                    {'name': 'Financial Resources', 'description': 'Financial assistance and planning'},
                    {'name': 'Ghana-Specific Resources', 'description': 'Local resources in Ghana'},
                ]
            },
            {
                'name': 'Prevention & Screening',
                'description': 'Cancer prevention and early detection',
                'icon': 'shield-check',
                'color': 'orange',
                'sort_order': 5,
                'subcategories': [
                    {'name': 'Early Detection', 'description': 'Screening and early detection methods'},
                    {'name': 'Prevention Tips', 'description': 'Lifestyle changes for cancer prevention'},
                    {'name': 'Screening Guidelines', 'description': 'When and how to get screened'},
                ]
            }
        ]

        created_categories = {}
        
        for cat_data in categories_data:
            # Create main category
            category, created = ResourceCategory.objects.get_or_create(
                name=cat_data['name'],
                defaults={
                    'description': cat_data['description'],
                    'slug': slugify(cat_data['name']),
                    'icon': cat_data['icon'],
                    'color': cat_data['color'],
                    'sort_order': cat_data['sort_order'],
                }
            )
            created_categories[cat_data['name']] = category
            
            if created:
                self.stdout.write(f'Created category: {category.name}')
            
            # Create subcategories
            for i, subcat_data in enumerate(cat_data.get('subcategories', [])):
                subcategory, created = ResourceCategory.objects.get_or_create(
                    name=subcat_data['name'],
                    parent=category,
                    defaults={
                        'description': subcat_data['description'],
                        'slug': slugify(subcat_data['name']),
                        'sort_order': i + 1,
                    }
                )
                if created:
                    self.stdout.write(f'  Created subcategory: {subcategory.name}')

        self.stdout.write('Creating educational resources...')
        
        # Sample educational resources
        resources_data = [
            {
                'title': 'Understanding Cancer: A Beginner\'s Guide',
                'description': 'A comprehensive introduction to what cancer is, how it develops, and basic terminology.',
                'content': '''
# Understanding Cancer: A Beginner's Guide

Cancer is a group of diseases characterized by the uncontrolled growth and spread of abnormal cells. If the spread is not controlled, it can result in death.

## What Causes Cancer?

Cancer is caused by changes (mutations) to the DNA within cells. These mutations can be:
- **Inherited**: Passed down from parents
- **Acquired**: Developed during a person's lifetime due to environmental factors

## Common Types of Cancer

### Breast Cancer
The most common cancer among women worldwide, including in Ghana.

### Cervical Cancer
Highly preventable through screening and HPV vaccination.

### Prostate Cancer
Common among men, especially those over 50.

### Colorectal Cancer
Affects the colon or rectum and is often preventable through screening.

## Key Terms to Know

- **Tumor**: An abnormal mass of tissue
- **Malignant**: Cancerous tumors that can spread
- **Benign**: Non-cancerous tumors that don't spread
- **Metastasis**: The spread of cancer to other parts of the body
- **Oncologist**: A doctor who specializes in treating cancer

## Important Note

This information is for educational purposes only. Always consult with healthcare professionals for medical advice specific to your situation.
                ''',
                'category': 'Cancer Basics',
                'resource_type': 'guide',
                'target_audience': ['patients', 'families', 'general'],
                'difficulty_level': 'beginner',
                'author': 'Ghana Cancer Lifeline Medical Team',
                'tags': ['cancer basics', 'introduction', 'terminology', 'types'],
                'is_featured': True,
            },
            {
                'title': 'Chemotherapy: What to Expect',
                'description': 'A detailed guide about chemotherapy treatment, side effects, and how to prepare.',
                'content': '''
# Chemotherapy: What to Expect

Chemotherapy uses medicines to destroy cancer cells. It can be given in different ways and schedules depending on your specific cancer type and treatment plan.

## How Chemotherapy Works

Chemotherapy drugs target rapidly dividing cells, which includes cancer cells. However, some healthy cells that divide quickly may also be affected, leading to side effects.

## Common Side Effects

### Physical Side Effects
- Fatigue and weakness
- Nausea and vomiting
- Hair loss
- Changes in appetite
- Increased risk of infection

### Managing Side Effects
- Stay hydrated
- Eat small, frequent meals
- Get adequate rest
- Follow your medical team's advice

## Preparing for Treatment

### Before Your First Session
1. Complete all pre-treatment tests
2. Arrange transportation
3. Prepare your home for recovery
4. Stock up on recommended foods and medications

### What to Bring
- Comfortable clothing
- Entertainment (books, music, tablet)
- Snacks and water
- List of current medications

## Support in Ghana

Many hospitals in Ghana offer chemotherapy services:
- Korle-Bu Teaching Hospital (Accra)
- Komfo Anokye Teaching Hospital (Kumasi)
- Ghana Cancer Centre

## Remember

Every person responds differently to chemotherapy. Your medical team will monitor you closely and adjust your treatment as needed.
                ''',
                'category': 'Treatment Information',
                'resource_type': 'guide',
                'target_audience': ['patients', 'caregivers'],
                'difficulty_level': 'intermediate',
                'author': 'Dr. Sarah Mensah, Oncologist',
                'tags': ['chemotherapy', 'treatment', 'side effects', 'preparation'],
                'is_featured': True,
            },
            {
                'title': 'Nutrition During Cancer Treatment',
                'description': 'Essential nutrition guidelines for maintaining strength during cancer treatment.',
                'content': '''
# Nutrition During Cancer Treatment

Good nutrition is crucial during cancer treatment. It helps you maintain strength, supports your immune system, and can help you feel better during treatment.

## Key Nutritional Goals

### Maintain Weight and Muscle Mass
- Eat protein-rich foods
- Include healthy fats
- Don't skip meals

### Support Your Immune System
- Include fruits and vegetables
- Stay hydrated
- Consider supplements as recommended by your doctor

## Foods to Emphasize

### Protein Sources
- Fish (tilapia, salmon)
- Chicken and lean meats
- Eggs
- Beans and legumes
- Nuts and seeds

### Fruits and Vegetables
- Leafy greens (spinach, kale)
- Colorful fruits (oranges, mangoes, papaya)
- Root vegetables (sweet potatoes, carrots)

### Whole Grains
- Brown rice
- Oats
- Whole wheat bread

## Managing Treatment-Related Eating Challenges

### For Nausea
- Eat small, frequent meals
- Try ginger tea
- Avoid strong smells
- Eat bland foods like crackers or toast

### For Loss of Appetite
- Make every bite count with nutrient-dense foods
- Try liquid nutrition supplements
- Eat with family or friends when possible

### For Mouth Sores
- Choose soft, moist foods
- Avoid spicy or acidic foods
- Use a straw for liquids

## Ghanaian Foods That Are Great During Treatment

### Traditional Nutritious Options
- **Kontomire stew** (rich in iron and vitamins)
- **Groundnut soup** (high in protein and healthy fats)
- **Banku with fish** (provides protein and carbohydrates)
- **Fresh fruits** like oranges, pineapple, and watermelon

## Food Safety

During treatment, your immune system may be weakened:
- Wash hands frequently
- Cook foods thoroughly
- Avoid raw or undercooked foods
- Store foods properly

## When to Seek Help

Contact your healthcare team if you experience:
- Significant weight loss
- Persistent nausea or vomiting
- Inability to eat or drink
- Signs of dehydration

Remember: Work with a registered dietitian who understands cancer treatment to create a personalized nutrition plan.
                ''',
                'category': 'Living with Cancer',
                'resource_type': 'guide',
                'target_audience': ['patients', 'caregivers', 'families'],
                'difficulty_level': 'beginner',
                'author': 'Ghana Cancer Lifeline Nutrition Team',
                'tags': ['nutrition', 'diet', 'treatment', 'ghanaian food', 'side effects'],
                'is_featured': True,
            },
            {
                'title': 'Cancer Screening Guidelines for Ghana',
                'description': 'Important screening recommendations for early cancer detection in Ghana.',
                'content': '''
# Cancer Screening Guidelines for Ghana

Early detection saves lives. Regular screening can find cancer before symptoms appear, when treatment is most effective.

## Breast Cancer Screening

### For Women Ages 40-49
- Annual clinical breast exams
- Consider mammography based on risk factors
- Monthly breast self-exams

### For Women Ages 50 and Above
- Annual mammograms
- Annual clinical breast exams
- Monthly breast self-exams

### High-Risk Women
- Earlier and more frequent screening
- Genetic counseling if family history present

## Cervical Cancer Screening

### For Women Ages 21-65
- Pap smear every 3 years
- HPV testing every 5 years (if available)
- Combined Pap and HPV testing every 5 years

### Prevention
- HPV vaccination for girls ages 9-14
- Safe sexual practices
- Regular screening even if vaccinated

## Prostate Cancer Screening

### For Men Ages 50 and Above
- Annual PSA blood test
- Digital rectal exam
- Discuss benefits and risks with doctor

### High-Risk Men (Ages 45 and Above)
- African men
- Men with family history
- Earlier screening recommended

## Colorectal Cancer Screening

### For Adults Ages 45-75
- Colonoscopy every 10 years
- Stool-based tests annually (if colonoscopy not available)
- Flexible sigmoidoscopy every 5 years

## Where to Get Screened in Ghana

### Major Hospitals
- **Korle-Bu Teaching Hospital** (Accra)
  - Comprehensive cancer screening services
  - Mammography and colonoscopy available

- **Komfo Anokye Teaching Hospital** (Kumasi)
  - Full screening services
  - Specialized cancer units

- **37 Military Hospital** (Accra)
  - Modern screening equipment
  - Preventive care programs

### Regional Hospitals
- Cape Coast Teaching Hospital
- Tamale Teaching Hospital
- Ho Teaching Hospital

### Private Clinics
- Trust Hospital (Accra)
- Nyaho Medical Centre (Accra)
- Various private clinics in major cities

## Cost and Insurance

### National Health Insurance Scheme (NHIS)
- Covers some screening services
- Check with your provider for coverage details

### Out-of-Pocket Costs
- Mammography: GHS 150-300
- Pap smear: GHS 50-100
- PSA test: GHS 30-80
- Colonoscopy: GHS 500-1000

## Preparing for Screening

### General Tips
- Schedule during the best time of your menstrual cycle (for women)
- Follow pre-screening instructions
- Bring insurance cards and identification
- List current medications

### Questions to Ask Your Doctor
- How often should I be screened?
- What are my risk factors?
- What do the results mean?
- What happens if something abnormal is found?

## Warning Signs to Watch For

Don't wait for screening if you have:
- Unusual lumps or bumps
- Changes in bowel or bladder habits
- Persistent cough or hoarseness
- Unusual bleeding
- Unexplained weight loss

## Remember

Screening is for people without symptoms. If you have concerning symptoms, see a healthcare provider immediately, regardless of when you were last screened.

Early detection saves lives. Make screening a priority for you and your loved ones.
                ''',
                'category': 'Prevention & Screening',
                'resource_type': 'guide',
                'target_audience': ['general', 'patients', 'families'],
                'difficulty_level': 'beginner',
                'author': 'Ghana Ministry of Health Cancer Prevention Team',
                'tags': ['screening', 'prevention', 'early detection', 'ghana', 'guidelines'],
                'is_featured': True,
            },
            {
                'title': 'Supporting a Loved One with Cancer',
                'description': 'A guide for family members and friends on how to provide meaningful support.',
                'content': '''
# Supporting a Loved One with Cancer

When someone you care about is diagnosed with cancer, you want to help but may not know how. Here's a guide to providing meaningful support.

## Immediate Support After Diagnosis

### Emotional Support
- Listen without trying to "fix" everything
- Let them express their feelings
- Avoid saying "I know how you feel"
- Offer specific help rather than "let me know if you need anything"

### Practical Support
- Offer to attend medical appointments
- Help with transportation
- Assist with household tasks
- Coordinate meals from friends and family

## During Treatment

### Be Flexible
- Treatment schedules can change
- Energy levels vary day to day
- Plans may need to be cancelled

### Helpful Actions
- Send encouraging texts (but don't expect immediate responses)
- Bring meals that are easy to reheat
- Offer to run errands
- Help with childcare or pet care

## Communication Tips

### What to Say
- "I'm thinking of you"
- "How are you feeling today?"
- "I'm here if you want to talk"
- "Can I bring dinner on Tuesday?"

### What to Avoid
- "Everything happens for a reason"
- "Stay positive"
- "At least it's not..."
- Comparing their situation to others

## Supporting Different Relationships

### For Spouses/Partners
- Maintain intimacy and connection
- Share household responsibilities
- Take care of your own health too
- Consider couples counseling if needed

### For Children
- Be honest in age-appropriate ways
- Maintain routines when possible
- Allow them to express emotions
- Seek professional help if needed

### For Parents
- Respect their independence
- Offer help without taking over
- Include them in family activities
- Be patient with their pace

## Taking Care of Yourself

### Caregiver Self-Care
- Set boundaries
- Ask for help from others
- Take breaks when needed
- Maintain your own health and interests

### Warning Signs of Caregiver Burnout
- Feeling overwhelmed or anxious
- Neglecting your own needs
- Becoming irritable or impatient
- Feeling isolated or alone

## Cultural Considerations in Ghana

### Family Involvement
- Extended family often plays a large role
- Respect cultural and religious beliefs
- Include traditional support systems
- Balance modern medicine with cultural practices

### Community Support
- Church and community groups often provide meals and assistance
- Traditional healers may be consulted alongside medical treatment
- Respect all forms of support the family finds helpful

## Financial Support

### Ways to Help
- Contribute to medical expenses
- Organize fundraising events
- Help apply for financial assistance programs
- Assist with insurance paperwork

### Resources in Ghana
- National Health Insurance Scheme
- NGO support programs
- Church and community assistance
- Employer benefits

## Long-Term Support

### During Recovery
- Celebrate milestones
- Be patient with the "new normal"
- Continue regular check-ins
- Support lifestyle changes

### If Treatment Isn't Working
- Focus on comfort and quality of life
- Respect their wishes and decisions
- Help create meaningful memories
- Consider hospice or palliative care options

## Supporting from a Distance

### If You Can't Be There Physically
- Regular phone calls or video chats
- Send care packages
- Coordinate local support
- Help with online tasks or research

## Remember

- Every person's cancer journey is different
- Your presence matters more than having the right words
- Small gestures can have a big impact
- It's okay to feel overwhelmed sometimes

The most important thing you can do is show up consistently and let your loved one know they're not alone in this journey.
                ''',
                'category': 'Support & Resources',
                'resource_type': 'guide',
                'target_audience': ['families', 'caregivers'],
                'difficulty_level': 'beginner',
                'author': 'Ghana Cancer Lifeline Support Team',
                'tags': ['family support', 'caregiving', 'emotional support', 'practical help'],
                'is_featured': False,
            }
        ]

        # Create resources
        for resource_data in resources_data:
            # Get the category
            category = created_categories.get(resource_data['category'])
            if not category:
                # Try to find by name
                try:
                    category = ResourceCategory.objects.get(name=resource_data['category'])
                except ResourceCategory.DoesNotExist:
                    self.stdout.write(f'Category not found: {resource_data["category"]}')
                    continue

            resource, created = EducationalResource.objects.get_or_create(
                title=resource_data['title'],
                defaults={
                    'slug': slugify(resource_data['title']),
                    'description': resource_data['description'],
                    'content': resource_data['content'],
                    'category': category,
                    'resource_type': resource_data['resource_type'],
                    'target_audience': resource_data['target_audience'],
                    'difficulty_level': resource_data['difficulty_level'],
                    'author': resource_data['author'],
                    'tags': resource_data['tags'],
                    'is_published': True,
                    'is_featured': resource_data['is_featured'],
                    'published_at': timezone.now(),
                }
            )
            
            if created:
                self.stdout.write(f'Created resource: {resource.title}')

        self.stdout.write(
            self.style.SUCCESS('Successfully populated educational content!')
        )