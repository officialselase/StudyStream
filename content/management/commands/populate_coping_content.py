from django.core.management.base import BaseCommand
from django.utils.text import slugify
from content.models import ResourceCategory, EducationalResource
from django.utils import timezone

class Command(BaseCommand):
    help = 'Populate coping-specific educational content'

    def handle(self, *args, **options):
        self.stdout.write('Creating coping-specific content...')
        
        # Get or create the "Living with Cancer" category
        living_category, created = ResourceCategory.objects.get_or_create(
            name="Living with Cancer",
            defaults={
                'description': 'Resources for coping with cancer diagnosis and treatment',
                'slug': 'living-with-cancer'
            }
        )
        
        # Get or create the "Mental Health" category
        mental_health_category, created = ResourceCategory.objects.get_or_create(
            name="Mental Health & Wellness",
            defaults={
                'description': 'Mental health support and wellness strategies',
                'slug': 'mental-health-wellness'
            }
        )
        
        # Get or create the "Support Systems" category
        support_category, created = ResourceCategory.objects.get_or_create(
            name="Support Systems",
            defaults={
                'description': 'Building and maintaining support networks',
                'slug': 'support-systems'
            }
        )

        # Coping strategies content
        coping_resources = [
            {
                'title': 'Managing Cancer-Related Anxiety',
                'category': mental_health_category,
                'content': '''
# Managing Cancer-Related Anxiety

Cancer diagnosis and treatment can trigger significant anxiety. Here are evidence-based strategies to help manage these feelings:

## Understanding Cancer Anxiety
- Anxiety is a normal response to cancer diagnosis
- Physical symptoms may include rapid heartbeat, sweating, difficulty breathing
- Emotional symptoms include worry, fear, restlessness

## Coping Strategies

### Breathing Techniques
1. **Deep Breathing**: Inhale for 4 counts, hold for 4, exhale for 6
2. **Box Breathing**: Inhale for 4, hold for 4, exhale for 4, hold for 4
3. **Progressive Muscle Relaxation**: Tense and release muscle groups

### Mindfulness Practices
- **Present Moment Awareness**: Focus on what you can control today
- **Meditation**: Start with 5-10 minutes daily
- **Grounding Techniques**: Name 5 things you see, 4 you hear, 3 you touch

### Cognitive Strategies
- **Thought Challenging**: Question catastrophic thoughts
- **Realistic Thinking**: Focus on facts rather than fears
- **Acceptance**: Acknowledge difficult emotions without judgment

## When to Seek Professional Help
- Anxiety interferes with daily activities
- Persistent sleep problems
- Avoiding medical appointments due to anxiety
- Thoughts of self-harm

## Resources in Ghana
- Ghana Health Service mental health units
- Private counseling services in major cities
- Support groups through cancer organizations
                ''',
                'tags': ['anxiety', 'mental-health', 'coping', 'mindfulness']
            },
            {
                'title': 'Dealing with Cancer Fatigue',
                'category': living_category,
                'content': '''
# Dealing with Cancer Fatigue

Cancer-related fatigue is different from normal tiredness. It's a persistent exhaustion that doesn't improve with rest.

## Understanding Cancer Fatigue
- Affects up to 90% of cancer patients
- Can be caused by treatment, cancer itself, or emotional stress
- May persist after treatment ends

## Energy Management Strategies

### Pacing Yourself
- **Energy Banking**: Save energy for important activities
- **Activity Scheduling**: Plan demanding tasks for when you feel best
- **Rest Breaks**: Take short breaks before you feel tired

### Physical Strategies
- **Gentle Exercise**: Light walking, stretching, or yoga
- **Sleep Hygiene**: Maintain regular sleep schedule
- **Nutrition**: Eat small, frequent meals with protein

### Emotional Strategies
- **Prioritize Activities**: Focus on what matters most
- **Ask for Help**: Delegate tasks to family and friends
- **Set Realistic Goals**: Adjust expectations during treatment

## Daily Living Tips
- Keep a fatigue diary to identify patterns
- Use energy-saving devices and techniques
- Plan activities around your energy levels
- Communicate with your healthcare team about fatigue levels

## When to Contact Your Doctor
- Sudden increase in fatigue
- Fatigue interfering with basic activities
- Signs of depression alongside fatigue
- Difficulty breathing with minimal activity
                ''',
                'tags': ['fatigue', 'energy-management', 'daily-living', 'treatment-side-effects']
            },
            {
                'title': 'Building Your Support Network',
                'category': support_category,
                'content': '''
# Building Your Support Network

A strong support network is crucial for cancer patients and their families. Here's how to build and maintain meaningful connections.

## Types of Support

### Emotional Support
- **Family and Friends**: People who listen and provide comfort
- **Support Groups**: Others who understand your experience
- **Counselors**: Professional emotional guidance

### Practical Support
- **Caregivers**: Help with daily tasks and medical appointments
- **Community Resources**: Transportation, meal programs
- **Healthcare Team**: Medical and nursing support

### Informational Support
- **Healthcare Providers**: Medical information and guidance
- **Cancer Organizations**: Educational resources
- **Online Communities**: Shared experiences and tips

## Building Your Network

### Identify Your Needs
- What type of support do you need most?
- When do you need support (treatment days, evenings)?
- Who in your life might be able to help?

### Communicating Your Needs
- **Be Specific**: "Can you drive me to treatment on Tuesdays?"
- **Be Honest**: Share how you're feeling and what helps
- **Express Gratitude**: Acknowledge support you receive

### Finding New Connections
- **Support Groups**: In-person or online cancer support groups
- **Religious Communities**: Churches, mosques, or spiritual centers
- **Community Organizations**: Local cancer societies
- **Online Forums**: Connect with others facing similar challenges

## Support in Ghana Context

### Traditional Support Systems
- Extended family networks
- Community elders and leaders
- Religious and spiritual communities
- Traditional healing practices alongside medical treatment

### Modern Support Resources
- Ghana Cancer Society support groups
- Hospital social workers
- NGOs focused on cancer support
- Online communities for Ghanaian cancer patients

## Maintaining Relationships
- Regular check-ins with supporters
- Reciprocate support when possible
- Set boundaries when needed
- Express appreciation regularly
                ''',
                'tags': ['support-network', 'relationships', 'community', 'ghana-specific']
            },
            {
                'title': 'Coping with Treatment Side Effects',
                'category': living_category,
                'content': '''
# Coping with Treatment Side Effects

Cancer treatments can cause various side effects. Here are strategies to manage common ones.

## Common Side Effects and Management

### Nausea and Vomiting
- **Dietary Changes**: Small, frequent meals; avoid strong odors
- **Ginger**: Natural remedy that may help reduce nausea
- **Medications**: Anti-nausea drugs as prescribed
- **Hydration**: Sip clear fluids throughout the day

### Hair Loss
- **Preparation**: Consider cutting hair short before treatment
- **Head Coverings**: Scarves, hats, or wigs for comfort and style
- **Scalp Care**: Gentle shampoos and moisturizers
- **Emotional Support**: Connect with others who've experienced hair loss

### Appetite Changes
- **Nutritious Options**: Focus on nutrient-dense foods
- **Flavor Enhancement**: Use herbs and spices to improve taste
- **Meal Timing**: Eat when you feel hungry, regardless of time
- **Supplements**: Discuss with healthcare team if needed

### Skin Changes
- **Gentle Care**: Use mild, fragrance-free products
- **Sun Protection**: Wear sunscreen and protective clothing
- **Moisturizing**: Keep skin hydrated with gentle lotions
- **Avoid Irritants**: Stay away from harsh chemicals

## Emotional Side Effects

### Mood Changes
- **Acknowledge Feelings**: It's normal to feel sad, angry, or scared
- **Professional Help**: Consider counseling or therapy
- **Medication**: Discuss antidepressants with your doctor if needed
- **Support Groups**: Connect with others facing similar challenges

### Cognitive Changes ("Chemo Brain")
- **Memory Aids**: Use calendars, lists, and reminders
- **Mental Exercises**: Puzzles, reading, or learning new skills
- **Organization**: Keep important items in designated places
- **Patience**: Be kind to yourself during cognitive recovery

## Communication with Healthcare Team
- Keep a side effect diary
- Report new or worsening symptoms promptly
- Ask about management strategies
- Discuss quality of life concerns

## Ghana-Specific Considerations
- Traditional remedies that may complement medical treatment
- Family involvement in care decisions
- Access to medications and supportive care
- Cultural approaches to discussing side effects
                ''',
                'tags': ['side-effects', 'treatment', 'symptom-management', 'quality-of-life']
            },
            {
                'title': 'Maintaining Hope and Resilience',
                'category': mental_health_category,
                'content': '''
# Maintaining Hope and Resilience

Building resilience helps you adapt to cancer's challenges while maintaining hope for the future.

## Understanding Resilience
- **Adaptability**: Ability to adjust to new circumstances
- **Emotional Regulation**: Managing difficult emotions effectively
- **Problem-Solving**: Finding solutions to challenges
- **Social Connection**: Maintaining relationships and seeking support

## Building Hope

### Focus on Possibilities
- **Treatment Advances**: New therapies and improved outcomes
- **Personal Strengths**: Recognize your coping abilities
- **Meaningful Goals**: Set achievable short and long-term goals
- **Success Stories**: Connect with survivors and thrivers

### Daily Practices
- **Gratitude**: Identify three things you're grateful for daily
- **Meaning-Making**: Find purpose in your experience
- **Future Planning**: Make plans for after treatment
- **Celebration**: Acknowledge small victories and milestones

## Resilience Strategies

### Emotional Resilience
- **Acceptance**: Acknowledge difficult emotions without judgment
- **Flexibility**: Adapt expectations as circumstances change
- **Self-Compassion**: Treat yourself with kindness
- **Emotional Expression**: Share feelings through talking, writing, or art

### Physical Resilience
- **Gentle Movement**: Exercise within your capabilities
- **Nutrition**: Fuel your body with healthy foods
- **Rest**: Prioritize sleep and recovery
- **Medical Compliance**: Follow treatment recommendations

### Social Resilience
- **Connection**: Maintain relationships with family and friends
- **Community**: Engage with support groups or communities
- **Communication**: Express needs and boundaries clearly
- **Reciprocity**: Give support to others when possible

## Cultural Resilience in Ghana

### Traditional Strengths
- **Ubuntu Philosophy**: "I am because we are" - community support
- **Spiritual Practices**: Prayer, meditation, traditional ceremonies
- **Extended Family**: Broad network of family support
- **Storytelling**: Sharing experiences and wisdom

### Modern Integration
- **Medical and Traditional**: Combining modern treatment with cultural practices
- **Technology**: Using digital tools to maintain connections
- **Education**: Learning about cancer to reduce fear and stigma
- **Advocacy**: Speaking up for better cancer care in Ghana

## When Hope Feels Difficult
- **Professional Support**: Counseling or therapy
- **Spiritual Care**: Religious or spiritual guidance
- **Peer Support**: Connect with other cancer patients
- **Medical Team**: Discuss concerns with healthcare providers

Remember: Hope isn't about denying reality—it's about believing in possibilities while facing challenges honestly.
                ''',
                'tags': ['hope', 'resilience', 'mental-health', 'cultural-support', 'spirituality']
            },
            {
                'title': 'Family and Caregiver Support',
                'category': support_category,
                'content': '''
# Family and Caregiver Support

Cancer affects not just patients but entire families. Here's guidance for supporting loved ones and caring for caregivers.

## For Family Members

### Understanding Your Role
- **Emotional Support**: Listen without trying to "fix" everything
- **Practical Help**: Assist with daily tasks and medical appointments
- **Advocacy**: Help navigate healthcare systems
- **Normalcy**: Maintain routines and relationships when possible

### Communication Tips
- **Ask Before Helping**: "What would be most helpful right now?"
- **Listen Actively**: Focus on understanding rather than responding
- **Share Feelings**: Express your own emotions appropriately
- **Respect Boundaries**: Honor the patient's need for space or independence

### Common Challenges
- **Feeling Helpless**: Focus on what you can control and provide
- **Caregiver Fatigue**: Take breaks and seek support for yourself
- **Role Changes**: Adapt to new family dynamics
- **Financial Stress**: Explore resources and assistance programs

## For Caregivers

### Self-Care Essentials
- **Physical Health**: Maintain your own medical appointments
- **Mental Health**: Seek counseling or support groups
- **Social Connections**: Don't isolate yourself from friends
- **Personal Time**: Schedule activities you enjoy

### Practical Caregiving
- **Organization**: Keep medical information and schedules organized
- **Communication**: Maintain contact with healthcare team
- **Emergency Planning**: Know what to do in medical emergencies
- **Resource Awareness**: Learn about available support services

### Managing Caregiver Stress
- **Recognize Signs**: Fatigue, irritability, depression, physical symptoms
- **Seek Help**: Don't try to do everything alone
- **Set Limits**: It's okay to say no to additional responsibilities
- **Professional Support**: Consider respite care services

## Supporting Children

### Age-Appropriate Communication
- **Young Children**: Simple, honest explanations about illness
- **Teenagers**: More detailed information and emotional support
- **Adult Children**: Include in decision-making when appropriate

### Maintaining Stability
- **Routines**: Keep school and activity schedules when possible
- **Emotional Support**: Validate their feelings and concerns
- **Professional Help**: Consider counseling for children struggling to cope

## Ghana Family Context

### Extended Family Involvement
- **Traditional Roles**: Elders, aunts, uncles in caregiving
- **Community Support**: Neighbors and community members
- **Collective Decision-Making**: Family meetings about care
- **Cultural Practices**: Traditional healing alongside medical treatment

### Modern Challenges
- **Urban vs. Rural**: Different support systems available
- **Migration**: Family members living far apart
- **Economic Factors**: Balancing work and caregiving responsibilities
- **Healthcare Access**: Navigating public and private healthcare options

## Building Family Resilience
- **Open Communication**: Regular family meetings about needs and concerns
- **Shared Responsibilities**: Distribute caregiving tasks among family members
- **Professional Resources**: Utilize social workers and patient navigators
- **Cultural Integration**: Blend traditional and modern support approaches

## Resources for Families
- Family support groups
- Caregiver education programs
- Respite care services
- Financial assistance programs
- Online resources and communities
                ''',
                'tags': ['family-support', 'caregiving', 'communication', 'children', 'ghana-family']
            }
        ]

        # Create the resources
        for resource_data in coping_resources:
            resource, created = EducationalResource.objects.get_or_create(
                title=resource_data['title'],
                defaults={
                    'content': resource_data['content'],
                    'category': resource_data['category'],
                    'slug': slugify(resource_data['title']),
                    'is_published': True,
                    'created_at': timezone.now(),
                    'updated_at': timezone.now()
                }
            )
            
            if created:
                # Add tags
                for tag_name in resource_data['tags']:
                    resource.tags.add(tag_name)
                
                self.stdout.write(
                    self.style.SUCCESS(f'Created resource: {resource.title}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Resource already exists: {resource.title}')
                )

        self.stdout.write(
            self.style.SUCCESS('Successfully populated coping content!')
        )