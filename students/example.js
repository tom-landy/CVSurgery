// Copy this file to students/<slug>.js and send the student ?s=<slug>.
// Slugs: lowercase letters, numbers and hyphens. Do not put a student's address, phone or email in here: this repo is public.
CVS.add({
title:'Build your CV in 4 questions',
teacher:'Mr Landy',
questions:[
 {id:'name',q:'What is your full name?',short:true},
 {id:'contact',q:'What are your phone number, email address and town?',hint:'Example: 07700 900123 | jo.bloggs@gmail.com | Bexhill-on-Sea',short:true},
 {id:'job',q:'Where do you work, and since when?',hint:'Employer, town, start month and year',short:true},
 {id:'duties',q:'What do you do there?',hint:'One thing per line.'}
],
cv:`
# {{name.upper|YOUR NAME}}
{{contact|phone | email | town}}

## PERSONAL PROFILE
I'm a first-year T-Level student at Bexhill 6th Form College and I work part-time at {{job.first|employer}}.

## WORK EXPERIENCE
**{{job|employer, town, since when}}**
- {{duties.lines|what you do there}}

## REFERENCES
Available on request.
`
});
