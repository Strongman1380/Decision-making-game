// Scenarios Database - Updated for Youth in Group Homes (Ages 12-18)
const scenarios = {
    "Everyday Choices": [
        // Level 1-2
        {
            level: 1,
            title: "Morning Routine",
            text: "You overslept and have 15 minutes before the school bus arrives. You can either take a quick shower OR eat breakfast, but not both. You have a test first period that you studied hard for.",
            category: "Everyday Choices"
        },
        {
            level: 1,
            title: "Allowance Spending",
            text: "You have $20 from your weekly allowance. You need school supplies that cost $12, but there's also a video game on sale for $15 that you've really wanted. You won't get more money until next week.",
            category: "Everyday Choices"
        },
        {
            level: 2,
            title: "Getting to School",
            text: "You missed the school bus and need to get to school for an important presentation. You could ask a staff member for a ride (they're busy), walk (45 minutes and you'll be late), or ask a friend's parent (but you'd owe them a favor).",
            category: "Everyday Choices"
        },
        {
            level: 2,
            title: "Weekend Plans",
            text: "You're invited to two events on Saturday: a friend's birthday party at the mall and a group home outing to the movies. Both sound fun, but you can only choose one. Your friend will be disappointed if you don't come to their party.",
            category: "Everyday Choices"
        },
        
        // Level 3-4
        {
            level: 3,
            title: "Room Assignment",
            text: "You're getting a new roommate in the group home. You can choose between sharing with someone you know but don't get along with, or someone new who seems nice but you're not sure about. Your current single room setup will change either way.",
            category: "Everyday Choices"
        },
        {
            level: 3,
            title: "Healthy Eating Challenge",
            text: "The group home serves healthy meals, but you've been buying junk food with your allowance and eating it in your room. You know it's not good for you, but the healthy food doesn't taste as good and your friends do the same thing.",
            category: "Everyday Choices"
        },
        {
            level: 4,
            title: "Phone Upgrade",
            text: "Your phone screen is cracked and it's getting hard to use. You've saved $200, but a new phone costs $300. You could buy a used phone for $150, ask staff for help getting a new one, or try to make your current phone last longer.",
            category: "Everyday Choices"
        },
        {
            level: 4,
            title: "Social Media Drama",
            text: "You're spending hours on social media every day, and it's affecting your sleep and grades. Your friends mainly communicate through these apps, but you're seeing posts that make you feel bad about yourself and your situation.",
            category: "Everyday Choices"
        },
        
        // Level 5-6
        {
            level: 5,
            title: "Job vs. School Balance",
            text: "You got an after-school job that pays well, but it's affecting your grades and you're missing group home activities. The money helps you save for your future, but staff are concerned about your schoolwork and social connections.",
            category: "Everyday Choices"
        },
        {
            level: 5,
            title: "Family Contact Decision",
            text: "Your biological parent wants to reconnect after being absent for years. You have mixed feelings - part of you wants a relationship, but you're also hurt and angry. Staff support whatever you decide, but the choice is yours.",
            category: "Everyday Choices"
        },
        {
            level: 6,
            title: "College Preparation",
            text: "You have the chance to take advanced classes that would help with college applications, but they're very challenging and would mean less time for your job and social activities. College seems far away, but these choices matter now.",
            category: "Everyday Choices"
        },
        {
            level: 6,
            title: "Environmental Club Leadership",
            text: "You're passionate about environmental issues and want to start a recycling program at school. It would take a lot of time and effort, and some students think it's pointless. You'd need to convince teachers and students to participate.",
            category: "Everyday Choices"
        },
        
        // Level 7-8
        {
            level: 7,
            title: "Post-Graduation Plans",
            text: "You're 17 and need to decide your path after aging out of the group home. You could go to college (debt but better opportunities), get a full-time job (immediate income but limited growth), or join a transitional living program (more support but less independence).",
            category: "Everyday Choices"
        },
        {
            level: 7,
            title: "Relationship vs. Future",
            text: "You're in a serious relationship with someone who wants you to stay in town after graduation, but you got accepted to a college in another state with a good program for your career goals. You love them but also want to pursue your dreams.",
            category: "Everyday Choices"
        },
        {
            level: 8,
            title: "Moral Dilemma at Work",
            text: "At your part-time job, you discover your manager is stealing money from the register. You need this job to save for your future, but you know what they're doing is wrong. Reporting it might cost you your job, but staying quiet makes you feel complicit.",
            category: "Everyday Choices"
        },
        {
            level: 8,
            title: "Mental Health Struggles",
            text: "You're dealing with depression and anxiety that's affecting your school performance and relationships. You could seek counseling (but worry about stigma), try to handle it alone (but it's getting worse), or talk to trusted adults (but feel vulnerable).",
            category: "Everyday Choices"
        },
        
        // Level 9-10
        {
            level: 9,
            title: "Independent Living Transition",
            text: "You're 18 and transitioning out of the group home. You must balance multiple priorities: finding stable housing, maintaining your job, continuing education, building healthy relationships, and managing your mental health. Each choice affects the others.",
            category: "Everyday Choices"
        },
        {
            level: 9,
            title: "Breaking Cycles",
            text: "You recognize negative patterns from your past that you don't want to repeat in your adult life. Breaking these cycles requires difficult choices about relationships, habits, and lifestyle. You want to create a different future for yourself.",
            category: "Everyday Choices"
        },
        {
            level: 10,
            title: "Life Direction Crisis",
            text: "At 18, you're questioning everything about your future path. You could follow the safe plan (steady job, local community college), take risks for your dreams (move away, pursue competitive field), or find a middle ground. Your choices will shape your entire adult life.",
            category: "Everyday Choices"
        },
        {
            level: 10,
            title: "Giving Back Decision",
            text: "You've overcome significant challenges and want to help other youth in similar situations. You could volunteer with younger kids in care, advocate for policy changes, or focus on building your own stability first. Consider your capacity and responsibility to others.",
            category: "Everyday Choices"
        }
    ],

    "Financial Decisions": [
        // Level 1-2
        {
            level: 1,
            title: "First Job Paycheck",
            text: "You just received your first paycheck of $120 from your part-time job. You want to buy new shoes ($80), save money for a phone ($40), and have spending money for the weekend ($30). You can't afford all three.",
            category: "Financial Decisions"
        },
        {
            level: 1,
            title: "Broken Phone",
            text: "Your phone screen cracked and will cost $75 to repair. You have $100 saved up from your allowance and odd jobs. You also wanted to buy a birthday gift for your friend ($30) and need money for lunch this week ($20).",
            category: "Financial Decisions"
        },
        {
            level: 2,
            title: "Credit Card Offer",
            text: "A store offers you a credit card with a $500 limit to buy clothes you need. The staff at the group home warned you about credit cards, but you really need new clothes and don't have enough cash saved up.",
            category: "Financial Decisions"
        },
        {
            level: 2,
            title: "Sale Temptation",
            text: "Your favorite gaming store is having a huge sale. You could get a game you've wanted for $30 instead of $60, but you've been saving that money for a school trip. The sale ends today, but the trip deposit is due next week.",
            category: "Financial Decisions"
        },
        
        // Level 3-4
        {
            level: 3,
            title: "Savings vs. Immediate Needs",
            text: "You've saved $300 from your job. You could put it in a savings account for your future, use it to buy a laptop for school (which would help your grades), or spend some on clothes and fun activities with friends.",
            category: "Financial Decisions"
        },
        {
            level: 3,
            title: "Transportation Decision",
            text: "You need reliable transportation to get to your job. You could save up for a used car ($2,000), buy a good bike ($300), or rely on public transit ($50/month). Each option affects your time, money, and independence differently.",
            category: "Financial Decisions"
        },
        {
            level: 4,
            title: "College Savings Plan",
            text: "You want to go to college but don't have money saved. You could work more hours now (less time for school), apply for scholarships (competitive and time-consuming), or take out student loans (debt but immediate access to education).",
            category: "Financial Decisions"
        },
        {
            level: 4,
            title: "Insurance Understanding",
            text: "You're turning 18 and need to understand insurance. You could stay on the group home's health plan (limited time), get basic coverage (cheaper but less protection), or get comprehensive coverage (expensive but better protection).",
            category: "Financial Decisions"
        },
        
        // Level 5-6
        {
            level: 5,
            title: "Housing After 18",
            text: "You're aging out of the group home and need housing. You could get a cheap apartment with roommates ($400/month but potential conflicts), live in transitional housing ($600/month with support), or try to find a host family (cheaper but less independence).",
            category: "Financial Decisions"
        },
        {
            level: 5,
            title: "Career vs. Education Investment",
            text: "You can take a full-time job that pays $15/hour immediately, or go to community college while working part-time (less money now but better opportunities later). College costs money but could lead to better careers.",
            category: "Financial Decisions"
        },
        {
            level: 6,
            title: "Building Credit History",
            text: "You're 18 and need to build credit for your future. You could get a secured credit card (requires deposit but builds credit), become an authorized user on someone's card (risky if they have problems), or wait until you have more income (safer but delays building credit).",
            category: "Financial Decisions"
        },
        {
            level: 6,
            title: "Emergency Fund Priority",
            text: "You're working and have $500 extra each month. You could build an emergency fund (boring but important), pay for additional job training (investment in future), or enjoy some of your hard-earned money (you've had so little growing up).",
            category: "Financial Decisions"
        },
        
        // Level 7-8
        {
            level: 7,
            title: "Starting a Small Business",
            text: "You have a business idea and $5,000 saved. You could start the business (risky but potential for growth), invest the money for your future (safer but slower growth), or use it for additional education/training (investment in yourself).",
            category: "Financial Decisions"
        },
        {
            level: 7,
            title: "Tax and Benefits Strategy",
            text: "You're working full-time and learning about taxes and benefits. You could maximize your take-home pay now, contribute to retirement (less money now but tax benefits), or focus on building skills that increase your earning potential.",
            category: "Financial Decisions"
        },
        {
            level: 8,
            title: "Unexpected Money Decision",
            text: "You receive $2,000 from a settlement or inheritance. You could pay off debt (immediate relief), invest in education or training (long-term benefit), help other youth in care (giving back), or save it for emergencies (financial security).",
            category: "Financial Decisions"
        },
        {
            level: 8,
            title: "Economic Hardship Response",
            text: "You lose your job during an economic downturn. You have some savings but limited options. You could take any available job (lower pay but immediate income), hold out for a better position (risky but potentially better), or go back to school (investment but more debt).",
            category: "Financial Decisions"
        },
        
        // Level 9-10
        {
            level: 9,
            title: "Long-term Financial Planning",
            text: "You're 25 and financially stable. You must balance multiple goals: saving for a house, building retirement savings, potentially starting a family, helping other youth in care, and enjoying life after years of struggle. Each choice affects your future options.",
            category: "Financial Decisions"
        },
        {
            level: 9,
            title: "Success and Responsibility",
            text: "Your business is doing well and you're financially comfortable. You could expand the business (more risk but growth), maintain current success (stable but limited growth), or sell and pursue other interests (freedom but uncertainty about what's next).",
            category: "Financial Decisions"
        },
        {
            level: 10,
            title: "Giving Back Strategy",
            text: "You've achieved financial success and want to help other youth in care. You could donate money to existing programs, start your own nonprofit, mentor individuals directly, or advocate for policy changes. Consider where you can make the biggest impact.",
            category: "Financial Decisions"
        },
        {
            level: 10,
            title: "Generational Impact",
            text: "You're thinking about the financial legacy you want to create. You could focus on building wealth for your own family, supporting systemic changes for youth in care, balancing both goals, or taking a completely different approach to success and money.",
            category: "Financial Decisions"
        }
    ],

    "Social Navigation": [
        // Level 1-2
        {
            level: 1,
            title: "Group Project Conflict",
            text: "In your school group project, one member isn't doing their share of work. The deadline is next week, and their part is crucial. You could do their work yourself, confront them directly, or tell the teacher.",
            category: "Social Navigation"
        },
        {
            level: 1,
            title: "Friend's Risky Behavior",
            text: "Your close friend has started vaping and asks you not to tell the group home staff. You're concerned about their health and the consequences if they get caught, but you also don't want to betray their trust or lose the friendship.",
            category: "Social Navigation"
        },
        {
            level: 2,
            title: "Rumors at School",
            text: "Students are spreading rumors about another kid in your group home that you know aren't true. The rumors could hurt their reputation and make their school experience worse. You could speak up, stay silent, or privately warn them.",
            category: "Social Navigation"
        },
        {
            level: 2,
            title: "Social Media Drama",
            text: "A friend posted something offensive on social media that's getting negative attention. People are asking if you agree with them since you're both from the group home. You disagree with the post but don't want to publicly embarrass your friend.",
            category: "Social Navigation"
        },
        
        // Level 3-4
        {
            level: 3,
            title: "Dating Boundaries",
            text: "You're dating someone whose friends don't like you because you're from a group home, and your friends think they're stuck-up. Both sides are pressuring you to choose. You care about both your relationship and your friendships.",
            category: "Social Navigation"
        },
        {
            level: 3,
            title: "Staff Expectations vs. Dreams",
            text: "The group home staff think you should focus on 'realistic' career goals, but you want to pursue something more ambitious like art or music. They're concerned about your future stability, but you feel they don't believe in your potential.",
            category: "Social Navigation"
        },
        {
            level: 4,
            title: "Witnessing Harassment",
            text: "You witness another student being bullied at school because they're from your group home. The victim asks you not to report it because they fear it will make things worse. You want to help but also respect their wishes.",
            category: "Social Navigation"
        },
        {
            level: 4,
            title: "Friend's Toxic Relationship",
            text: "Your best friend is in what you believe is an unhealthy relationship. They defend their partner and get angry when you express concerns. You're worried about their wellbeing but don't want to push them away or lose the friendship.",
            category: "Social Navigation"
        },
        
        // Level 5-6
        {
            level: 5,
            title: "Identity and Belonging",
            text: "You're struggling with feeling different from your peers because of your background. You could hide your group home experience (easier socially but feels dishonest), be open about it (authentic but potentially face judgment), or only share with close friends (middle ground but still complicated).",
            category: "Social Navigation"
        },
        {
            level: 5,
            title: "Mentor Relationship Boundaries",
            text: "An adult mentor is offering to help you in ways that go beyond their role - like giving you money or letting you stay at their house. You appreciate their kindness, but staff have warned you about appropriate boundaries. You don't want to seem ungrateful.",
            category: "Social Navigation"
        },
        {
            level: 6,
            title: "Peer Pressure vs. Values",
            text: "Your friend group is engaging in activities that could get you in serious trouble (drinking, drugs, or illegal activities). You don't want to participate, but you also don't want to lose your friends or be seen as a snitch. You value both safety and belonging.",
            category: "Social Navigation"
        },
        {
            level: 6,
            title: "Advocacy vs. Privacy",
            text: "You have the opportunity to speak publicly about your experience in foster care to help other youth, but it would mean sharing personal details about your past. You want to help others but also value your privacy and worry about how people will see you.",
            category: "Social Navigation"
        },
        
        // Level 7-8
        {
            level: 7,
            title: "Romantic Relationship Disclosure",
            text: "You're in a serious relationship and need to decide when and how to tell your partner about your background in foster care. You're worried they might judge you or treat you differently, but you also want honesty in the relationship.",
            category: "Social Navigation"
        },
        {
            level: 7,
            title: "Workplace Discrimination",
            text: "You suspect you're being treated differently at work because of your background. You could confront the issue directly (might create conflict), document everything and report it (formal but risky), or try to prove yourself through work (avoids conflict but accepts unfairness).",
            category: "Social Navigation"
        },
        {
            level: 8,
            title: "Family Reconciliation Complexity",
            text: "Your biological family wants to reconnect now that you're successful. You have mixed feelings about their motives and your own healing. You could rebuild relationships cautiously, set firm boundaries, or maintain distance. Each choice affects your emotional wellbeing.",
            category: "Social Navigation"
        },
        {
            level: 8,
            title: "Professional Network Building",
            text: "You're trying to build professional connections, but many networking events assume certain backgrounds and experiences you don't have. You could adapt and fit in (potentially compromising authenticity), find alternative networks (limiting but more comfortable), or create your own opportunities.",
            category: "Social Navigation"
        },
        
        // Level 9-10
        {
            level: 9,
            title: "Systemic Change Advocacy",
            text: "You're in a position to influence policies affecting youth in care, but taking a public stance could affect your career and personal life. You must balance your responsibility to advocate for change with your own stability and the potential backlash.",
            category: "Social Navigation"
        },
        {
            level: 9,
            title: "Intergenerational Trauma Healing",
            text: "You're working to heal from your past while building healthy relationships and potentially starting your own family. You must navigate complex decisions about therapy, family planning, and breaking cycles while maintaining your current relationships and responsibilities.",
            category: "Social Navigation"
        },
        {
            level: 10,
            title: "Leadership and Representation",
            text: "You're offered a high-profile position where you'd be representing youth who've been in care. This could create positive change but also puts pressure on you to be a perfect example. You must balance personal authenticity with public responsibility.",
            category: "Social Navigation"
        },
        {
            level: 10,
            title: "Legacy and Impact",
            text: "You must decide how to use your voice and experience to create lasting change. You could focus on individual mentoring (direct impact), policy advocacy (systemic change), public speaking (awareness), or behind-the-scenes support (sustainable but less visible). Consider your capacity and the greatest need.",
            category: "Social Navigation"
        }
    ],

    "Employment Readiness": [
        // Level 1-2
        {
            level: 1,
            title: "First Job Interview",
            text: "You have a job interview tomorrow but realize you don't have appropriate clothes. You could borrow from a friend (might not fit well), ask group home staff for help (but feel embarrassed), or explain the situation to the interviewer.",
            category: "Employment Readiness"
        },
        {
            level: 1,
            title: "Calling in Sick",
            text: "You wake up feeling unwell on a busy day at your part-time job. You're not severely ill but don't feel 100%. You could go to work anyway (might get others sick), call in sick (you're still new), or ask to work a shorter shift.",
            category: "Employment Readiness"
        },
        {
            level: 2,
            title: "Workplace Mistake",
            text: "You made an error at your part-time job that could cost the business money. You could try to fix it quietly (might not work), immediately tell your supervisor (honest but scary), or wait to see if anyone notices (risky).",
            category: "Employment Readiness"
        },
        {
            level: 2,
            title: "Schedule Conflict",
            text: "Your boss asks you to work extra hours, but it conflicts with a group home activity that's important to you. You want to show dedication at work but also don't want to miss the group home event. You need this job but also value the relationships at home.",
            category: "Employment Readiness"
        },
        
        // Level 3-4
        {
            level: 3,
            title: "Skill Development Gap",
            text: "Your job requires computer skills you don't have, and you're struggling to keep up. You could admit your limitations and ask for training (might look incompetent), try to learn on your own time (stressful but shows initiative), or fake it until you figure it out (risky).",
            category: "Employment Readiness"
        },
        {
            level: 3,
            title: "Workplace Conflict",
            text: "You have a personality conflict with a coworker that's affecting your work environment. You could address it directly with them (confrontational), ask your supervisor to intervene (might seem immature), or try to work around the problem (avoiding but limiting).",
            category: "Employment Readiness"
        },
        {
            level: 4,
            title: "Promotion Opportunity",
            text: "You and another employee are both being considered for a promotion to shift supervisor. You have less experience but work harder. You could highlight your strengths (confident), point out their weaknesses (competitive but mean), or just do your best work (passive).",
            category: "Employment Readiness"
        },
        {
            level: 4,
            title: "Workplace Safety Issue",
            text: "You notice your workplace is cutting corners on safety to save money. It's not immediately dangerous but could become a problem. Reporting it might make you look like a troublemaker, but ignoring it could lead to someone getting hurt.",
            category: "Employment Readiness"
        },
        
        // Level 5-6
        {
            level: 5,
            title: "Career Path Decision",
            text: "You're doing well at your current job, but it doesn't align with your long-term goals. You could stay for stability and steady income, look for a job more aligned with your interests (risky but potentially rewarding), or try to grow within your current company.",
            category: "Employment Readiness"
        },
        {
            level: 5,
            title: "Work-School Balance",
            text: "Your job demands are increasing just as you're trying to finish high school or start college. You could reduce your work hours (less money but better grades), drop some classes (immediate income but delayed education), or try to manage both (stressful but keeps options open).",
            category: "Employment Readiness"
        },
        {
            level: 6,
            title: "Leadership Opportunity",
            text: "You're offered a team leader position at work, which would mean supervising some of your current peers. You'd get more money and experience, but it might change your relationships with coworkers and add stress. You're not sure you're ready for the responsibility.",
            category: "Employment Readiness"
        },
        {
            level: 6,
            title: "Industry Changes",
            text: "Technology is changing your industry, and some jobs are becoming obsolete. You could learn new skills to adapt (time-consuming and expensive), look for work in a different field (starting over), or hope your current job remains stable (risky but easier).",
            category: "Employment Readiness"
        },
        
        // Level 7-8
        {
            level: 7,
            title: "Job Offer vs. Stability",
            text: "You receive a job offer that pays significantly more and offers better opportunities, but it's in a different city where you don't know anyone. You'd have to leave your support network and start over, but it could be great for your career.",
            category: "Employment Readiness"
        },
        {
            level: 7,
            title: "Entrepreneurial Risk",
            text: "You have an idea for a business that could be successful, but it would require leaving your stable job and using your savings. You have no safety net if it fails, but it could provide the independence and success you've always wanted.",
            category: "Employment Readiness"
        },
        {
            level: 8,
            title: "Ethical Workplace Dilemma",
            text: "You discover your company is engaged in practices that harm customers or the community. You could report it (right thing to do but might end your career), look for another job quietly (safer but takes time), or try to change things from within (difficult and uncertain).",
            category: "Employment Readiness"
        },
        {
            level: 8,
            title: "Professional Identity Crisis",
            text: "You're successful in your career but realize it doesn't fulfill you or align with your values. You could continue for financial security (stable but unsatisfying), make a dramatic career change (risky but potentially rewarding), or find ways to make your current work more meaningful.",
            category: "Employment Readiness"
        },
        
        // Level 9-10
        {
            level: 9,
            title: "Industry Leadership Role",
            text: "You're offered a high-level position where your decisions would affect many employees and their families. You'd have the power to create positive change but also the responsibility for difficult decisions. You must balance profit, people, and principles.",
            category: "Employment Readiness"
        },
        {
            level: 9,
            title: "Mentorship and Giving Back",
            text: "You're successful and want to help other youth from similar backgrounds enter your field. You could formally mentor individuals (time-intensive but direct impact), create programs or scholarships (broader impact but less personal), or advocate for systemic changes (policy level but slower results).",
            category: "Employment Readiness"
        },
        {
            level: 10,
            title: "Legacy Building",
            text: "You're established in your career and thinking about your professional legacy. You could focus on maximizing your own success and wealth, dedicate yourself to training the next generation, work on solving systemic problems in your industry, or balance all these priorities.",
            category: "Employment Readiness"
        },
        {
            level: 10,
            title: "Systemic Change Leadership",
            text: "You're in a position to influence how your industry treats and supports youth from disadvantaged backgrounds. You could work within existing systems for gradual change, advocate for disruptive reforms, or create alternative pathways. Consider your influence, responsibility, and the potential impact.",
            category: "Employment Readiness"
        }
    ],

    "Community Interaction": [
        // Level 1-2
        {
            level: 1,
            title: "Neighborhood Issue",
            text: "Your neighbor complains that kids from the group home are too loud when walking to school. You could talk to the other kids about being quieter, ignore the complaint, or ask a staff member to handle it.",
            category: "Community Interaction"
        },
        {
            level: 1,
            title: "Volunteer Opportunity",
            text: "A local charity asks you to volunteer 2 hours every weekend helping younger kids. You want to help, but you also need time for homework and friends. You're not sure you can commit long-term, but it sounds meaningful.",
            category: "Community Interaction"
        },
        {
            level: 2,
            title: "School Event Participation",
            text: "Your school is having a fundraiser, but you don't have money to contribute like other students. You could skip the event (miss out on fun), participate without contributing money (might feel awkward), or find another way to help (like volunteering time).",
            category: "Community Interaction"
        },
        {
            level: 2,
            title: "Local Business Support",
            text: "A local business owner has been kind to kids from your group home, giving discounts and being welcoming. Now they're struggling financially. You could organize other kids to support them, spread the word on social media, or just continue shopping there when you can.",
            category: "Community Interaction"
        },
        
        // Level 3-4
        {
            level: 3,
            title: "Community Garden Project",
            text: "Your group home wants to start a community garden, but some neighbors are opposed, worried about property values and 'those kids' being around. You could help advocate for the project, stay out of the conflict, or try to build relationships with concerned neighbors.",
            category: "Community Interaction"
        },
        {
            level: 3,
            title: "Helping a Homeless Person",
            text: "A homeless person regularly asks for help outside your school. You want to help but don't have much money. You could give what little you have, offer food instead of money, connect them with services you know about, or feel bad but do nothing.",
            category: "Community Interaction"
        },
        {
            level: 4,
            title: "Community Safety Concerns",
            text: "Crime has increased in your neighborhood, and some residents blame the group home. You know this isn't fair, but the tension is affecting everyone. You could speak up at community meetings, organize positive activities to change perceptions, or stay quiet to avoid conflict.",
            category: "Community Interaction"
        },
        {
            level: 4,
            title: "School Policy Advocacy",
            text: "Your school has policies that seem to unfairly target students from your background (dress codes, discipline policies, etc.). You could organize other students to advocate for change, work with sympathetic teachers, or accept things as they are to avoid making waves.",
            category: "Community Interaction"
        },
        
        // Level 5-6
        {
            level: 5,
            title: "Youth Voice in Local Government",
            text: "The city council is making decisions that affect youth in care, but no one with your experience is involved in the process. You could attend meetings to speak up (intimidating but important), organize other youth to get involved, or trust that adults will make good decisions.",
            category: "Community Interaction"
        },
        {
            level: 5,
            title: "Cultural Bridge Building",
            text: "Your community is becoming more diverse, but there's tension between different groups. As someone who's experienced being an outsider, you could help build bridges between communities, focus on your own challenges, or get involved in specific cultural groups.",
            category: "Community Interaction"
        },
        {
            level: 6,
            title: "Educational Equity Advocacy",
            text: "You notice that students from your group home and similar backgrounds aren't getting the same opportunities as other students. You could advocate for changes in school policies, mentor younger students individually, or focus on your own success first.",
            category: "Community Interaction"
        },
        {
            level: 6,
            title: "Community Resource Development",
            text: "Your community lacks resources for youth aging out of care. You could work to develop new programs, connect with existing organizations in other areas, or focus on building your own stability before helping others.",
            category: "Community Interaction"
        },
        
        // Level 7-8
        {
            level: 7,
            title: "Policy Advocacy Leadership",
            text: "You have the opportunity to testify before state legislators about policies affecting youth in care. This could create real change but would also make you a public face for these issues. You must balance advocacy with your privacy and other life goals.",
            category: "Community Interaction"
        },
        {
            level: 7,
            title: "Community Development Initiative",
            text: "Your neighborhood needs economic development, but proposed projects might displace current residents, including your group home. You could advocate for inclusive development, oppose changes that threaten your community, or try to find middle-ground solutions.",
            category: "Community Interaction"
        },
        {
            level: 8,
            title: "Social Justice Movement",
            text: "A social justice movement is gaining momentum in your community, addressing issues you care about. You could become actively involved (time-consuming and potentially risky), support from the sidelines, or focus on other priorities while being generally supportive.",
            category: "Community Interaction"
        },
        {
            level: 8,
            title: "Intergenerational Healing",
            text: "Your community has a history of not supporting youth in care well. You could work to heal these relationships and change attitudes, focus on building new supportive networks, or concentrate on your own healing and success.",
            category: "Community Interaction"
        },
        
        // Level 9-10
        {
            level: 9,
            title: "Regional System Change",
            text: "Multiple communities in your region need better support systems for youth in care. You could help coordinate regional efforts, focus on your local community, or work at the state level for policy changes. Each approach has different impacts and resource requirements.",
            category: "Community Interaction"
        },
        {
            level: 9,
            title: "Cross-Sector Collaboration",
            text: "You're in a position to bring together different sectors (government, nonprofits, businesses, faith communities) to better support youth in care. This could create significant change but requires navigating complex relationships and competing interests.",
            category: "Community Interaction"
        },
        {
            level: 10,
            title: "National Influence",
            text: "You have the opportunity to influence national policies and attitudes about youth in care. This could help thousands of young people but would require significant personal sacrifice and public exposure. You must balance potential impact with personal costs.",
            category: "Community Interaction"
        },
        {
            level: 10,
            title: "Legacy Community Building",
            text: "You want to create lasting change in how communities support youth in care. You could focus on changing systems and policies, building new institutions and programs, changing cultural attitudes, or training the next generation of advocates. Consider where you can make the most lasting impact.",
            category: "Community Interaction"
        }
    ],

    "Crisis Response": [
        // Level 1-2
        {
            level: 1,
            title: "Medical Emergency",
            text: "Another kid in your group home has a severe allergic reaction and is having trouble breathing. Staff aren't immediately available. You could call 911, look for their EpiPen, run to get staff, or try to help them yourself.",
            category: "Crisis Response"
        },
        {
            level: 1,
            title: "Friend in Distress",
            text: "Your friend at school is crying and says they're having a really bad day at home. They won't say what's wrong but seem really upset. You could stay with them, try to get them to talk, find a trusted adult, or give them space.",
            category: "Crisis Response"
        },
        {
            level: 2,
            title: "Fire Safety",
            text: "You smell smoke in the group home late at night. You're not sure where it's coming from, but everyone else seems to be asleep. You could investigate yourself, wake up staff immediately, pull the fire alarm, or wake up other kids first.",
            category: "Crisis Response"
        },
        {
            level: 2,
            title: "Lost Child",
            text: "You're at the mall and see a small child crying, looking for their parent. The child is scared and doesn't know their parent's phone number. You could help them look for their parent, take them to security, call the police, or wait with them for their parent to find them.",
            category: "Crisis Response"
        },
        
        // Level 3-4
        {
            level: 3,
            title: "Peer Mental Health Crisis",
            text: "Your roommate has been acting strangely and talking about hurting themselves. They made you promise not to tell anyone, but you're really worried about their safety. You could break your promise and tell staff, try to help them yourself, or convince them to seek help.",
            category: "Crisis Response"
        },
        {
            level: 3,
            title: "Witnessing Abuse",
            text: "You witness what looks like an adult hitting a child in public. You're not sure if you should get involved, but the child seems scared and hurt. You could intervene directly, call the police, find other adults to help, or document what you see.",
            category: "Crisis Response"
        },
        {
            level: 4,
            title: "Friend's Substance Crisis",
            text: "Your friend has taken something (drugs or alcohol) and is acting dangerously. They're not thinking clearly and could hurt themselves or others. You could call for medical help, try to keep them safe yourself, call their family, or get other friends to help.",
            category: "Crisis Response"
        },
        {
            level: 4,
            title: "Natural Disaster Response",
            text: "A severe storm has caused power outages and flooding in your area. The group home has some damage, and you're not sure if it's safe to stay. You could help evacuate younger kids, try to secure the building, call emergency services, or wait for staff instructions.",
            category: "Crisis Response"
        },
        
        // Level 5-6
        {
            level: 5,
            title: "School Threat Situation",
            text: "You hear rumors about a potential threat at your school. The information is unclear, and you're not sure if it's credible. You could report it to school authorities, warn your friends, stay home, or try to verify the information first.",
            category: "Crisis Response"
        },
        {
            level: 5,
            title: "Financial Crisis Response",
            text: "Your group home is facing budget cuts that might affect services or force some kids to move. You could organize other youth to advocate for funding, accept the changes, look for alternative resources, or help younger kids cope with the uncertainty.",
            category: "Crisis Response"
        },
        {
            level: 6,
            title: "Community Emergency",
            text: "A major accident has blocked the main road to your community, and emergency services can't get through. Someone in your neighborhood needs immediate medical attention. You could try to help transport them, attempt to clear the road, or find alternative routes for help.",
            category: "Crisis Response"
        },
        {
            level: 6,
            title: "Workplace Violence Threat",
            text: "A coworker has been making threats and showing concerning behavior. Management hasn't taken action despite reports. You're worried about everyone's safety but don't want to escalate unnecessarily or make things worse for the person who might need help.",
            category: "Crisis Response"
        },
        
        // Level 7-8
        {
            level: 7,
            title: "System Failure Crisis",
            text: "The foster care system in your area is overwhelmed, and kids are being placed in unsafe situations. You could speak out publicly about the problems, work within the system to make changes, help individual kids directly, or focus on preventing others from entering the system.",
            category: "Crisis Response"
        },
        {
            level: 7,
            title: "Community Trauma Response",
            text: "A tragic event has affected your community, and many people are struggling. As someone who's dealt with trauma, you could help others cope, focus on your own healing, organize community support, or advocate for professional mental health resources.",
            category: "Crisis Response"
        },
        {
            level: 8,
            title: "Economic Crisis Impact",
            text: "An economic downturn is affecting your community severely, with many families struggling and social services being cut. You could organize mutual aid efforts, advocate for government assistance, help individuals directly, or focus on protecting your own stability.",
            category: "Crisis Response"
        },
        {
            level: 8,
            title: "Youth Homelessness Crisis",
            text: "Many youth are aging out of care with nowhere to go, and homelessness is increasing. You could open your home to help others, advocate for more transitional housing, provide direct support and resources, or work on policy changes to prevent homelessness.",
            category: "Crisis Response"
        },
        
        // Level 9-10
        {
            level: 9,
            title: "Systemic Crisis Leadership",
            text: "Multiple systems supporting vulnerable youth are failing simultaneously. You're in a position to coordinate response efforts, but resources are limited and needs are overwhelming. You must make difficult decisions about priorities while maintaining hope and effectiveness.",
            category: "Crisis Response"
        },
        {
            level: 9,
            title: "Generational Trauma Response",
            text: "Your community is dealing with the long-term effects of systemic trauma affecting multiple generations. You could focus on healing current trauma, preventing future trauma, addressing root causes, or building resilience. Each approach requires different strategies and resources.",
            category: "Crisis Response"
        },
        {
            level: 10,
            title: "National Crisis Response",
            text: "A national crisis is disproportionately affecting youth in care and other vulnerable populations. You have the platform and experience to influence the response, but it would require significant personal sacrifice and there are no guarantees of success.",
            category: "Crisis Response"
        },
        {
            level: 10,
            title: "Future Crisis Prevention",
            text: "You're in a position to help society prepare for future crises that will affect vulnerable youth. You could focus on building resilient systems, training future leaders, changing policies and attitudes, or creating new models of support. Consider long-term impact versus immediate needs.",
            category: "Crisis Response"
        }
    ]
};

// Utility functions for scenario management
const ScenarioManager = {
    // Get scenarios by difficulty level range
    getScenariosByLevel: function(minLevel, maxLevel) {
        const filteredScenarios = {};
        
        Object.keys(scenarios).forEach(category => {
            filteredScenarios[category] = scenarios[category].filter(scenario => 
                scenario.level >= minLevel && scenario.level <= maxLevel
            );
        });
        
        return filteredScenarios;
    },
    
    // Get random scenario from a category within level range
    getRandomScenario: function(category, minLevel = 1, maxLevel = 10) {
        const categoryScenarios = scenarios[category] || [];
        const levelFilteredScenarios = categoryScenarios.filter(scenario => 
            scenario.level >= minLevel && scenario.level <= maxLevel
        );
        
        if (levelFilteredScenarios.length === 0) {
            return null;
        }
        
        const randomIndex = Math.floor(Math.random() * levelFilteredScenarios.length);
        return levelFilteredScenarios[randomIndex];
    },
    
    // Get all categories
    getCategories: function() {
        return Object.keys(scenarios);
    },
    
    // Get scenario count by category and level
    getScenarioCount: function(category, minLevel = 1, maxLevel = 10) {
        const categoryScenarios = scenarios[category] || [];
        return categoryScenarios.filter(scenario => 
            scenario.level >= minLevel && scenario.level <= maxLevel
        ).length;
    }
};