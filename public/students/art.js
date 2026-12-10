CVS.add({
title:'Build your placement CV in 11 questions',
teacher:'Mr Landy',
intro:'Your CV is already strong. These questions are about turning claims into proof: numbers, names of software, dates and results. Your CV fills in on the right as you type. When you are done, press Copy my answers and send them to Mr Landy.',
questions:[
 {id:'name',q:'What is your full name?',hint:'This goes at the top of your CV.',short:true},
 {id:'contact',q:'What are your phone number, email address and town?',hint:'Example: 07700 900123 | jo.bloggs@gmail.com | Hastings. Your town is enough, you do not need your full address or postcode. Use a personal email you will still have after college.',short:true},
 {id:'placement',q:'What kind of placement do you want, and in what kind of team?',hint:'Be specific. Example: an operations or admin team in a manufacturing company, where I can use my production experience.',short:true},
 {id:'switch',q:'Why did you move from Engineering to Management and Administration?',hint:'Every employer will ask this, so answer it first. One or two sentences in the first person. Example: My engineering placement showed me that I enjoy planning and organising the work more than doing it on the machines, so I chose a T Level that leads into operations and management.'},
 {id:'no7',q:'Your No7 Contact Lenses placement: which town, start and end dates, and how many days or hours in total?',hint:'Example: Hastings, October 2025 to May 2026, 45 days (315 hours)',short:true},
 {id:'trays',q:'The drip trays: how many did you make, what CAD software did you use, and what difference did they make?',hint:'Numbers win here. Example: 6 trays, modelled in Fusion 360, stopped coolant leaking onto the floor around 3 machines. Also: did anyone at No7 praise the work?'},
 {id:'admin',q:'What exactly did your data entry and admin work involve?',hint:'At No7 and at Hastings Sofa Company. What system or software, what kind of records, roughly how many a day. One thing per line.'},
 {id:'sofa',q:'Hastings Sofa Company: which month in 2023, and how long were you there?',hint:'Example: June 2023, one week',short:true},
 {id:'excel',q:'What can you actually do in Excel?',hint:'Be honest and specific. Examples: SUM and AVERAGE formulas, sorting and filtering, charts, VLOOKUP, a budget, conditional formatting.',short:true},
 {id:'languages',q:'Which languages do you speak, and how well?',hint:'Your grade 9 in Russian is a real selling point. Example: English (fluent), Russian (fluent, spoken and written), Latvian (conversational).',short:true},
 {id:'sport',q:'Kickboxing: how long have you trained, and have you done any gradings or competitions?',hint:'Example: training for 4 years at a club in Hastings, yellow belt, two competitions',short:true}
],
cv:`
# {{name.upper|YOUR NAME}}
{{contact|phone | email | town}}

## PERSONAL PROFILE
T Level Management and Administration student at Bexhill College, looking for an industry placement in {{placement|the kind of placement and team you want}}. I have already completed a T Level in Engineering and Manufacturing with a Merit, including a placement at No7 Contact Lenses where I designed and made drip trays that went straight into use on the production line. I am careful with detail, confident with data entry and Excel, and used to working to a client's specification and a deadline.
{{switch|why you moved from engineering to management}}

## KEY ACHIEVEMENTS
- T Level in Engineering and Manufacturing, Merit, 2024 to 2026
- Designed and made drip trays for No7 Contact Lenses, delivered on deadline and used in production straight away: {{trays|how many, which software, what difference they made}}
- GCSE Russian, grade 9
- Languages: {{languages|languages you speak and how well}}

## KEY SKILLS
- Administration and data entry: entering job information to client specifications and keeping records in order
- Excel: {{excel|what you can do in Excel}}
- CAD and technical drawing: from hand sketches to a CAD model for a real client project
- Attention to detail: polishing and adjusting lenses to client specifications and checking work against written instructions
- Problem-solving: researching components and specifications to meet a client's needs
- Communication: helped write and test work instructions for the production line

## WORK EXPERIENCE
**No7 Contact Lenses**, industry placement, manufacturing and production
{{no7|town, start and end dates, total days or hours}}
- Led a project to design and make drip trays to improve the manufacturing process: hand sketches, a CAD model, research into components, delivered on deadline with guidance from my college tutor
- Assembled components and carried out routine tasks on the production line
- Helped write and test work instructions, and tested new machinery, recording and reporting what I found
- Cleaned lenses in sonic baths, and polished and adjusted them to client specifications
- Cleaned and recalibrated tools and CNC machinery under supervision
- {{admin.lines|what your data entry and admin work involved}}

**Hastings Sofa Company**, work experience, production, finance and administration
{{sofa|month and year, how long}}
- Updated Excel spreadsheets, organised paper records and securely shredded old documents for the finance and admin team
- Made a pouffe from a schematic: built the frame, applied spray foam and fabric, and finished it
- Organised the stores area, and loaded and unloaded delivery lorries

## EDUCATION
**Bexhill College**
T Level Management and Administration, 2026 to 2028 (current)
T Level Engineering and Manufacturing, 2024 to 2026, Merit

**The St Leonards Academy**, GCSEs 2024
Russian 9, Design and Technology (Resistant Materials) 6, Mathematics 5, English Language 5, English Literature 4, Combined Science 5-4, Technical Award in Digital Technology Pass, Spoken Language Endorsement Distinction

## INTERESTS
Kickboxing: {{sport|how long, gradings, competitions}}. I also train at the gym and play football and basketball with friends.

## REFERENCES
Available on request.
`
});
