CVS.add({
title:'Build your CV in 12 questions',
teacher:'Mr Landy',
questions:[
 {id:'name',q:'What is your full name?',hint:'This goes at the top of your CV.',short:true},
 {id:'contact',q:'What are your phone number, email address and town?',hint:'Example: 07700 900123 | jo.bloggs@gmail.com | St Leonards-on-Sea. Your town is enough, you do not need your full address.',short:true},
 {id:'school',q:'Which secondary school did you go to, and when?',hint:'Example: Bexhill Academy, 2021 to 2026',short:true},
 {id:'gcse',q:'What grades did you get in every GCSE?',hint:'List them all, including English Language. Example: English Language 6, Design and Technology 5, PE 6, Food Technology 4'},
 {id:'wexp',q:'Where did you do your work experience, and for how long?',hint:'Company name, town, month and year, and how many days or weeks. Example: Tesco, Bexhill, June 2025, one week',short:true},
 {id:'tasks',q:'What did you actually do on your work experience?',hint:'Give three things, one per line. Be specific: which section, what equipment, what kind of customers.'},
 {id:'trust',q:'Were you trusted to do anything on your own, or did anyone praise you?',hint:'Example: left in charge of restocking the drinks aisle; my supervisor said I was the most reliable student they had had'},
 {id:'club',q:'What is your rugby club called, which age group, and since when have you been captain?',hint:'Example: Hastings and Bexhill RFC, Under 18s, captain since 2021',short:true},
 {id:'results',q:'What has your team achieved, and how many players are in the squad?',hint:'League positions, cups, tournaments, awards for you or the team. Example: squad of 22, county cup finalists 2025, I won players’ player of the year 2024'},
 {id:'captain',q:'What do you do as captain apart from playing?',hint:'Example: lead warm-ups, give the team talk, talk to the referee, help coach the younger age groups'},
 {id:'other',q:'Any other work, paid or unpaid?',hint:'Part-time jobs, helping a family business, babysitting, dog walking, volunteering, coaching. One per line. Leave blank if none.'},
 {id:'college',q:'What have you done well at college so far, and which computer programs can you use?',hint:'A presentation, group task, good attendance, enrichment. Programs such as Word, Excel, PowerPoint, Outlook, Canva.'}
],
cv:`
# {{name.upper|YOUR NAME}}
{{contact|phone | email | town}}

## PERSONAL PROFILE
I'm in my first year of a T-Level in Management and Administration at Bexhill 6th Form College. I've captained {{club.first|club name}} for five years and completed work experience at {{wexp.first|employer}}. I'm confident speaking to customers, I learn quickly, and I'm used to a team relying on me. I'm looking for a part-time role near home where I can bring the same reliability I show on and off the pitch.

## KEY ACHIEVEMENTS
- Captain of {{club|club, age group, since when}}. {{results|squad size and team achievements}}
- Work experience at {{wexp|employer, town, when, how long}}. {{trust|responsibility or praise}}
- Grade 7 in English Literature at GCSE
- {{college|college achievement so far}}

## KEY SKILLS
- Customer service: dealing with customer questions face to face
- Leadership: {{captain|what you do as captain}}
- Adaptable: picked up new tasks quickly in an unfamiliar workplace

## EDUCATION
**Bexhill 6th Form College**, September 2026 to present
T-Level Management and Administration, working towards Distinction

**{{school|school name and years}}**
GCSEs: English Literature 7, Mathematics 5, {{gcse|all other grades}}

## WORK EXPERIENCE
**{{wexp|employer, town, when}}**, school work experience
- {{tasks.lines|three things you did}}

{{?other}}
## OTHER EXPERIENCE
- {{other.lines}}
{{/other}}

## INTERESTS AND ACTIVITIES
Rugby: captain of {{club|club and age group}}.

## REFERENCES
Available on request.
`
});
