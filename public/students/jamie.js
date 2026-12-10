CVS.add({
title:'Build your placement CV in 10 questions',
teacher:'Mr Landy',
questions:[
 {id:'name',q:'What is your full name?',hint:'This goes at the top of your CV. Your current CV has no name on it.',short:true},
 {id:'contact',q:'What are your phone number, email address and town?',hint:'Example: 07700 900123 | jo.bloggs@gmail.com | Bexhill-on-Sea. Use a sensible email address.',short:true},
 {id:'job',q:'Where is your kitchen job, what is your real job title, and since when?',hint:'Name of the restaurant or pub, town, start month and year, hours a week. If you are not actually the sous-chef (second in charge of the kitchen), say what you are, e.g. kitchen assistant or commis chef. An employer will check.',short:true},
 {id:'kitchen',q:'What do you actually do in the kitchen, and what are you trusted with?',hint:'One thing per line. Examples: prep for a 60-cover Sunday service, food safety checks, stock rotation, opening or closing, training new staff.'},
 {id:'dallaglio',q:'Tell me about your Dallaglio RugbyWorks leadership qualification.',hint:'When did you do it, what were the two tasks, what did you do as leader of the twelve, and how did it go?'},
 {id:'dofe',q:'Tell me about your Duke of Edinburgh Bronze Award.',hint:'When did you finish it? What was your volunteering, your skill, your physical activity, and where was your expedition?'},
 {id:'scouts',q:'Tell me about being a Scout young leader.',hint:'Which group, since when, what age are the young people, how many, and an example of an activity you planned and ran.'},
 {id:'tui',q:'What did you do on your TUI virtual work placement?',hint:'When was it, which website was it on (e.g. Springpod), what tasks did you do, and did you produce anything or get a certificate?'},
 {id:'excel',q:'What can you actually do in Excel?',hint:'Be honest and specific. Examples: SUM and AVERAGE formulas, charts, a budget, sorting and filtering data, conditional formatting.'},
 {id:'other',q:'Anything else: school years, other qualifications, and what kind of placement you want?',hint:'Example: Bexhill Academy 2021 to 2026; Level 2 Food Hygiene certificate; want a placement in a finance or accounts team.'}
],
cv:`
# {{name.upper|YOUR NAME}}
{{contact|phone | email | town}}

## PERSONAL PROFILE
I'm a first-year T-Level Management and Administration student at Bexhill College, looking for an industry placement where I can learn how the finance side of a business works. I work part-time in a kitchen at {{job.first|workplace}} alongside college, I've completed my Duke of Edinburgh Bronze Award and a Dallaglio RugbyWorks leadership qualification, and I volunteer as a young leader with my local Scout group.

## KEY ACHIEVEMENTS
- Dallaglio RugbyWorks leadership qualification: {{dallaglio|when, the tasks, what you did as leader, result}}
- Duke of Edinburgh Bronze Award, including six months of volunteering: {{dofe|when, volunteering, skill, physical, expedition}}
- Scout young leader: {{scouts|group, since when, ages, numbers, example activity}}
- Grade 6 in GCSE Maths and Geography

## WORK EXPERIENCE
**{{job|workplace, job title, since when, hours}}**
- {{kitchen.lines|what you do and are trusted with}}

**TUI**, virtual work placement
- {{tui|when, platform, tasks, outcome}}

## EDUCATION
**Bexhill College**, September 2026 to present
T-Level Management and Administration

**Bexhill Academy**
GCSEs: Maths 6, Geography 6, English Language 4, English Literature 4, Engineering Level 2 Merit

## KEY SKILLS
- IT: Microsoft Word and PowerPoint; Excel: {{excel|what you can do in Excel}}
- Time management: working fast and accurately during busy kitchen services
- Leadership: planning and running activities for young people and leading a team of twelve

## OTHER INFORMATION
{{other|school years, other qualifications, placement wanted}}

## REFERENCES
Available on request.
`
});
