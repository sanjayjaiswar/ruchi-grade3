"""Generate original Scratch 3 projects and the matching learning sequence."""
from pathlib import Path
from hashlib import md5
import json, zipfile
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/scratch-projects'; OUT.mkdir(exist_ok=True)
# Original SVG classroom artwork; no personal information.
CAT='<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><g stroke="#633b20" stroke-width="3" stroke-linejoin="round"><path fill="#fbb050" d="M32 18 17 1 14 39Q5 61 28 76L25 91 39 96 44 80 62 80 67 95 83 92 77 76Q96 60 85 36L83 1 67 18Z"/><path fill="#fbb050" d="M78 73Q110 78 94 48" stroke-linecap="round"/><ellipse fill="#ffe9bd" cx="50" cy="64" rx="26" ry="17"/><ellipse cx="33" cy="43" rx="4" ry="7" fill="#242837"/><ellipse cx="67" cy="43" rx="4" ry="7" fill="#242837"/><path d="M45 53 55 53 50 58Z" fill="#633b20"/><path fill="none" d="M39 64Q50 74 61 64"/></g></svg>'
CAT2=CAT.replace('#fbb050','#ff8e88').replace('M39 64Q50 74 61 64','M39 68Q50 56 61 68')
STAR='<svg xmlns="http://www.w3.org/2000/svg" width="76" height="76" viewBox="0 0 76 76"><path d="M38 3 48 27 74 28 54 45 61 71 38 57 15 71 22 45 2 28 28 27Z" fill="#ffdc5e" stroke="#bc791b" stroke-width="3"/><circle cx="30" cy="37" r="3"/><circle cx="46" cy="37" r="3"/><path d="M31 45 Q38 52 45 45" fill="none" stroke="#593515" stroke-width="2"/></svg>'
ROBOT='<svg xmlns="http://www.w3.org/2000/svg" width="84" height="100" viewBox="0 0 84 100"><rect x="11" y="18" width="62" height="60" rx="13" fill="#99d5ff" stroke="#244c7d" stroke-width="3"/><path d="M42 19V5" stroke="#244c7d" stroke-width="4"/><circle cx="42" cy="5" r="4" fill="#f7b833"/><circle cx="29" cy="42" r="6" fill="#244c7d"/><circle cx="55" cy="42" r="6" fill="#244c7d"/><rect x="26" y="59" width="32" height="9" rx="3" fill="#fff"/><path d="M19 79 15 94M65 79 69 94" stroke="#244c7d" stroke-width="8" stroke-linecap="round"/></svg>'
BG='<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"><rect width="480" height="360" fill="#f8fbff"/><rect y="285" width="480" height="75" fill="#e1f2e4"/><path d="M0 285 Q90 267 180 285T360 285T540 285" fill="none" stroke="#afd9be" stroke-width="3"/></svg>'
ASSETS={}
def costume(name,svg,w,h):
    data=svg.encode(); aid=md5(data).hexdigest(); ASSETS[aid+'.svg']=data
    return dict(assetId=aid,name=name,bitmapResolution=1,md5ext=aid+'.svg',dataFormat='svg',rotationCenterX=w/2,rotationCenterY=h/2)
COSTUMES={'Cat':[costume('cat-a',CAT,100,100),costume('cat-b',CAT2,100,100)], 'Star':[costume('star',STAR,76,76)],'Robot':[costume('robot',ROBOT,84,100)]}
BACKDROP=costume('Park',BG,480,360)
COLORS={'Events':'event','Motion':'motion','Looks':'looks','Control':'control','Sensing':'sensing','Operators':'operators','Variables':'variables'}
def B(category,label,opcode,inputs=None,fields=None,body=None):
    return dict(category=category,label=label,opcode=opcode,inputs=inputs or {},fields=fields or {},body=body or [])
def n(v):return [1,[4,str(v)]]
def t(v):return [1,[10,str(v)]]
flag=lambda:B('Events','when ⚑ green flag clicked','event_whenflagclicked')
click=lambda:B('Events','when this sprite clicked','event_whenthisspriteclicked')
key=lambda k:B('Events',f'when [{k}] key pressed','event_whenkeypressed',fields={'KEY_OPTION':[k,None]})
move=lambda v:B('Motion',f'move [{v}] steps','motion_movesteps',{'STEPS':n(v)})
go=lambda x,y:B('Motion',f'go to x: [{x}] y: [{y}]','motion_gotoxy',{'X':n(x),'Y':n(y)})
cx=lambda v:B('Motion',f'change x by [{v}]','motion_changexby',{'DX':n(v)})
cy=lambda v:B('Motion',f'change y by [{v}]','motion_changeyby',{'DY':n(v)})
say=lambda s,sec:B('Looks',f'say [{s}] for [{sec}] seconds','looks_sayforsecs',{'MESSAGE':t(s),'SECS':n(sec)})
wait=lambda v:B('Control',f'wait [{v}] seconds','control_wait',{'DURATION':n(v)})
turn=lambda v:B('Motion',f'turn ↻ [{v}] degrees','motion_turnright',{'DEGREES':n(v)})
repeat=lambda v,body:B('Control',f'repeat [{v}]','control_repeat',{'TIMES':n(v)},body=body)
nextcost=lambda:B('Looks','next costume','looks_nextcostume')
color=lambda:B('Looks','change [color] effect by [25]','looks_changeeffectby',{'CHANGE':n(25)},{'EFFECT':['COLOR',None]})
setscore=lambda:B('Variables','set [Score] to [0]','data_setvariableto',{'VALUE':[1,[10,'0']]},{'VARIABLE':['Score','score-var']})
addscore=lambda:B('Variables','change [Score] by [1]','data_changevariableby',{'VALUE':n(1)},{'VARIABLE':['Score','score-var']})
randomxy=lambda:B('Motion','go to [random position]','motion_goto',{'TO':{'menu':'motion_goto_menu','field':'TO','value':'_random_'}})
broadcast=lambda:B('Events','broadcast [hello]','event_broadcast',{'BROADCAST_INPUT':[1,[11,'hello','hello-msg']]})
receive=lambda:B('Events','when I receive [hello]','event_whenbroadcastreceived',fields={'BROADCAST_OPTION':['hello','hello-msg']})
ask=lambda q:B('Sensing',f'ask [{q}] and wait','sensing_askandwait',{'QUESTION':t(q)})
answer=B('Sensing','answer','sensing_answer')
eq=lambda:B('Operators','< (answer) = [12] >','operator_equals',{'OPERAND1':{'block':answer,'shadow':[10,'']},'OPERAND2':t('12')})
ifcorrect=lambda:B('Control','if < answer = 12 > then','control_if',{'CONDITION':{'block':eq()}},body=[say('Correct!',2)])
lessons=[]
def lesson(id,group,title,concept,why,goal,scripts,steps,predict,choices,correct,explain,challenge,positions=None,score=False,msg=False):
    # scripts is ordered sprite name => list of stacks; step tuples (zone, action, check, optional stack/block indices).
    lesson=dict(id=id,group=group,title=title,concept=concept,why=why,goal=goal,sprites=list(scripts),scripts=[{'sprite':s,'stacks':st} for s,st in scripts.items()],steps=[{'zone':z,'action':a,'check':c,**({'script':idx[0],'stack':idx[1],'block':idx[2]} if idx else {})} for z,a,c,*idx0 in steps for idx in [idx0[0] if idx0 else None]],predict=predict,choices=choices,correct=correct,explain=explain,challenge=challenge)
    lessons.append(lesson)
    def project(finished):
        def target(name,stacks,i):
            blocks={}; k=0
            def add(b,parent=None,top=False,x=0,y=0):
                nonlocal k
                k+=1; bid=f'b{k}'; o={'opcode':b['opcode'],'next':None,'parent':parent,'inputs':{},'fields':b['fields'],'shadow':False,'topLevel':top}
                blocks[bid]=o
                if top:o.update(x=x,y=y)
                for key,val in b['inputs'].items():
                    if isinstance(val,dict):
                        if 'menu' in val:
                            k+=1; child=f'b{k}'
                            blocks[child]={'opcode':val['menu'],'next':None,'parent':bid,'inputs':{},'fields':{val['field']:[val['value'],None]},'shadow':True,'topLevel':False}
                            o['inputs'][key]=[1,child]
                        else:
                            child=add(val['block'],bid); o['inputs'][key]=[3,child,val['shadow']] if 'shadow' in val else [2,child]
                    else:o['inputs'][key]=val
                if b['body']:
                    first=chain(b['body'],bid); o['inputs']['SUBSTACK']=[2,first]
                return bid
            def chain(stack,parent=None,x=0,y=0):
                first=prev=None
                for b in stack:
                    id=add(b,prev or parent,prev is None and parent is None,x,y)
                    if prev:blocks[prev]['next']=id
                    else:first=id
                    prev=id
                return first
            if finished:
                for si,st in enumerate(stacks):chain(st,x=40+(si%2)*310,y=35+(si//2)*240)
            px,py=(positions or {}).get(name,(0,0))
            return {'isStage':False,'name':name,'variables':{},'lists':{},'broadcasts':{},'blocks':blocks,'comments':{},'currentCostume':0,'costumes':COSTUMES[name],'sounds':[],'volume':100,'layerOrder':i+1,'visible':True,'x':px,'y':py,'size':80,'direction':90,'draggable':False,'rotationStyle':'all around'}
        variables={'score-var':['Score',0]} if score and finished else {}
        broadcasts={'hello-msg':'hello'} if msg and finished else {}
        stage={'isStage':True,'name':'Stage','variables':variables,'lists':{},'broadcasts':broadcasts,'blocks':{},'comments':{},'currentCostume':0,'costumes':[BACKDROP],'sounds':[],'volume':100,'layerOrder':0,'tempo':60,'videoTransparency':50,'videoState':'on','textToSpeechLanguage':None}
        monitors=[{'id':'score-var','mode':'default','opcode':'data_variable','params':{'VARIABLE':'Score'},'spriteName':None,'value':0,'width':0,'height':0,'x':5,'y':5,'visible':True,'sliderMin':0,'sliderMax':100,'isDiscrete':True}] if score and finished else []
        targets=[stage]+[target(s,ss,i) for i,(s,ss) in enumerate(scripts.items())]
        obj={'targets':targets,'monitors':monitors,'extensions':[],'meta':{'semver':'3.0.0','vm':'0.2.0','agent':'Grade 3 Scratch learning studio'}}
        name=id+('-example' if finished else '-starter')+'.sb3'
        with zipfile.ZipFile(OUT/name,'w',zipfile.ZIP_DEFLATED) as z:
            z.writestr('project.json',json.dumps(obj,separators=(',',':')))
            for c in [BACKDROP]+[c for s in scripts for c in COSTUMES[s]]:z.writestr(c['md5ext'],ASSETS[c['md5ext']])
    project(False);project(True)
def setup(sprite='Cat',extra=''):
    first=('file','Open Scratch in a new tab. Start a new project: choose Create, or use File → New if the editor is already open. Save any previous work first. No download is needed.','You see the default cat (Sprite1), an empty code area, and the green flag.')
    if sprite=='Star':
        second=('sprite','Click Choose a Sprite under the stage. Search Star and choose it. Select the original cat thumbnail and click its trash icon. Select Star and open the Code tab.','Only the Star sprite remains; its Code area is empty.')
    elif 'Robot' in extra:
        second=('sprite','Select the default cat and rename Sprite1 to Cat in the Sprite name field. Click Choose a Sprite, search Robot and choose it. Set Cat x to -110 and Robot x to 110; set both y to 0. Select Cat again and open Code.','Cat is on the left and Robot is on the right. Cat is selected; both code areas are empty.')
    elif 'Costumes' in extra:
        second=('sprite','Select the default cat. Rename Sprite1 to Cat. Click the Costumes tab to see the two built-in cat costumes, then click Code.','Cat is selected, with two costumes and an empty code area.')
    else:
        second=('sprite','Click the default cat thumbnail below the stage. In the Sprite name field, rename Sprite1 to Cat. Click the Code tab.','Cat is selected with a purple outline; colored block categories appear on the left.')
    return [first,second]

def add(z,what,check,s=0,st=0,b=0):return (z,what,check,(s,st,b))
def run(expect):return ('stage','Click the green flag above the stage. Watch what happens.',expect)
lesson('hello','01 · Foundations','Hello, Scratch!','Sprites, stage, events and sequence','A sprite is a character. The stage is the world it lives in. Code blocks snap together and run in order.','Make the cat move and say hello.',{'Cat':[[flag(),move(10),say('Hello!',2)]]},setup()+[
add('Events','Click the yellow Events category. Drag the “when green flag clicked” hat block into the middle code area.','A yellow hat block sits alone.',b=0),
add('Motion','Click blue Motion. Drag “move 10 steps” directly below the hat until it snaps.','The blue block connects under the yellow block.',b=1),
add('Looks','Click purple Looks. Drag “say Hello! for 2 seconds” underneath the blue block.','Three blocks are connected in one stack.',b=2),run('The cat moves 10 steps and says Hello! for two seconds.')],
'Which block starts the program?',['move 10 steps','when green flag clicked','say Hello!'],1,'The yellow hat listens for the green flag. The blocks underneath run from top to bottom.','Change Hello! to a greeting of your choice, then test again.')
lesson('coordinates','01 · Foundations','Move on a map','Coordinates: x and y','The stage center is (0, 0). x means left/right; y means up/down. Negative numbers go left or down.','Place the cat, then move it right and up.',{'Cat':[[flag(),go(-100,-60),cx(120),cy(80),say('I made it!',2)]]},setup()+[
add('Events','Drag the green flag hat from Events to the code area.','Yellow hat is at the top.',b=0),
add('Motion','Drag “go to x: y:” under it. Click the x number and type -100. Click y and type -60.','The reset block shows x -100, y -60.',b=1),
add('Motion','Drag “change x by 10” below. Replace 10 with 120.','The cat will go right by 120.',b=2),
add('Motion','Drag “change y by 10” below. Replace 10 with 80.','The cat will move up by 80.',b=3),
add('Looks','Drag a say-for-seconds block underneath. Type I made it! in the text field.','The stack has five blocks.',b=4),run('It starts at (-100,-60) and ends at (20,20).')],
'Which axis moves up and down?',['x','y','Both always'],1,'The vertical axis is y. Positive y moves up.','Set change y by to -80. Predict the new position.')
lesson('spin','01 · Foundations','Make a spin dance','Loops and timing','A repeat loop runs the blocks inside it a set number of times. A wait lets your eyes see each change.','Spin a full circle in four quarter turns.',{'Cat':[[flag(),repeat(4,[turn(90),wait(.25)]),say('Ta-da!',2)]]},setup()+[
add('Events','Drag the green flag hat into the code area.','It is the start of the stack.',b=0),
add('Control','Drag orange “repeat 10” below the hat. Change 10 to 4.','The orange C-shaped block has room inside.',b=1),
add('Motion','Drag clockwise turn into the opening of repeat. Change the number to 90.','The turn block is INSIDE repeat.',b=1),
add('Control','Drag “wait 1 seconds” directly below turn, still INSIDE repeat. Type 0.25.','Both turn and wait sit inside the orange C.',b=1),
add('Looks','Drag “say Ta-da! for 2 seconds” below the bottom of repeat, outside it.','The greeting happens after the four turns.',b=2),run('The cat turns four times and says Ta-da! once.')],
'4 turns of 90 degrees make how many degrees?',['90','180','360'],2,'4 × 90 = 360, one full turn.','Use repeat 8 and turn 45 degrees. Will it finish facing the same way?')
lesson('costumes','01 · Foundations','Make a costume animation','Costume, appearance and timing','Costumes are drawings belonging to one sprite. Changing costumes makes animation. A wait separates the frames.','Alternate between two cat costumes.',{'Cat':[[flag(),repeat(6,[nextcost(),wait(.3)]),say('Showtime!',2)]]},setup(extra='Click Costumes to see the two built-in cat drawings, then return to Code.')+[
add('Events','Drag the green flag hat into the code area.','The hat is first.',b=0),
add('Control','Add repeat 6 beneath the hat.','The loop will run six times.',b=1),
add('Looks','Find “next costume” and drag it inside the repeat loop.','Purple block sits inside orange.',b=1),
add('Control','Put wait 0.3 seconds directly under next costume inside the loop.','Two blocks are inside repeat.',b=1),
add('Looks','Add say Showtime! for 2 seconds outside the loop, underneath it.','The final speech comes after the animation.',b=2),run('The cat changes between the two drawings six times, then talks.')],
'What lets us see the different costumes?',['A wait block','The project title','The sprite thumbnail'],0,'A short wait gives every costume time to appear.','Change the wait from 0.3 to 1. Which version looks faster?')
lesson('keyboard','02 · Interactions','Arrow-key explorer','Keyboard events','Different hat blocks can start separate scripts. Each arrow key will run just its own movement.','Move a cat in all four directions.',{'Cat':[[key('right arrow'),cx(20)],[key('left arrow'),cx(-20)],[key('up arrow'),cy(20)],[key('down arrow'),cy(-20)],[flag(),go(0,0)]]},setup()+[
add('Events','Choose Events; drag “when space key pressed”. Open its dropdown and select right arrow.','The hat now says right arrow.',st=0),
add('Motion','Snap “change x by 10” beneath it. Type 20.','Right arrow moves x by 20.',st=0,b=1),
add('Events','Make a second separate hat with left arrow. Add “change x by -20” from Motion.','Two separate stacks: right +20, left -20.',st=1),
add('Events','Make an up arrow hat. Snap “change y by 20” below it.','Up uses y, not x.',st=2),
add('Events','Make a down arrow hat. Snap “change y by -20” below it.','Down uses y -20.',st=3),
add('Motion','Add a separate green flag hat with “go to x: 0 y: 0” below it.','Green flag resets to center.',st=4,b=1),
('stage','Click green flag. Press each arrow on a physical keyboard. On a touchscreen, use a keyboard if available.','Right/left move along x; up/down along y.')],
'What should the left-arrow stack do?',['change x by -20','change y by 20','change x by 20'],0,'Negative x moves the sprite to the left.','Make right move by 40. Is it twice as far?')
lesson('click-art','02 · Interactions','Tap the color star','Click events and effects','An event can happen when you tap a sprite rather than the green flag. Effects change the way the sprite looks.','Tap the star and change its color.',{'Star':[[click(),color()]]},setup('Star')+[
add('Events','Drag “when this sprite clicked” into the code area.','The yellow hat mentions this sprite.',b=0),
add('Looks','Drag “change color effect by 25” under the hat.','The purple effects block is attached.',b=1),
('stage','Tap the star on the stage five times. You do not need to use a keyboard.','Each tap changes its color.')],
'What causes the effect to change?',['Click the sprite itself','Click a blank spot on the stage','Rename the project'],0,'This sprite clicked runs when that particular sprite is tapped.','Try an effect other than color and compare.')
lesson('score','03 · Games & stories','Star collector','Variables and random positions','A variable is a named place to remember a value. Score can start at zero and increase after every successful tap.','Make a tap game where every star gives one point.',{'Star':[[flag(),setscore(),go(0,0)],[click(),addscore(),randomxy()]]},setup('Star')+[
('Variables','Click the orange Variables category, then Make a Variable. Type Score, select For all sprites, and press OK.','The Score monitor appears.'),
add('Events','Drag the green flag hat. From Variables snap “set Score to 0” below it.','Every new game resets the score.',st=0,b=1),
add('Motion','Snap “go to x: 0 y: 0” directly below set Score.','Starting star position is the center.',st=0,b=2),
add('Events','Drag a separate “when this sprite clicked” hat into the code area.','A new script responds to taps.',st=1,b=0),
add('Variables','Below the tap hat, drag “change Score by 1”.','Every tap adds one point.',st=1,b=1),
add('Motion','Drag “go to random position” beneath the score block.','The star moves after each tap.',st=1,b=2),
('stage','Click the flag. Tap the star three times. Click the flag to reset and play again.','The score becomes 1, 2, 3; the flag resets it to 0.')],
'What is the score after three taps?',['0','3','6'],1,'Each tap increases the stored Score by one.','Change the points per tap to 2. What will the score be after four taps?',score=True)
lesson('story','03 · Games & stories','Two friends talk','Broadcasting and receiving','Broadcasts are named messages that sprites can send to each other. A receiving sprite runs its matching script.','Make a cat call the robot and get a reply.',{'Cat':[[flag(),say('Hello, Robot!',2),broadcast()]],'Robot':[[receive(),say('Hello, Cat!',2)]]},setup(extra='There are two sprites: Cat and Robot.')+[
add('Events','With Cat selected, drag the green flag hat into its code area.','Cat has a green flag script.',s=0,b=0),
add('Looks','Add say Hello, Robot! for 2 seconds under the hat.','Cat speaks first.',s=0,b=1),
add('Events','Drag broadcast below say. Open the message dropdown, choose New message, type hello, and confirm. Select hello.','Cat sends the message after speaking.',s=0,b=2),
('sprite','Click Robot thumbnail under the stage.','Robot is selected; its code area is empty.'),
add('Events','Drag “when I receive hello” from Events into Robot’s code area. Use the message dropdown to select hello.','Robot listens for the exact same message.',s=1,b=0),
add('Looks','Attach say Hello, Cat! for 2 seconds below the receive hat.','Robot has a two-block script.',s=1,b=1),run('Cat talks, then Robot replies after Cat finishes.')],
'Why does Robot wait for Cat?',['It hears the hello message','The color of its costume','It is on the right of the stage'],0,'Cat broadcasts only after its two-second say block finishes.','Change the two speech messages. Keep the broadcast and receive names the same.',positions={'Cat':(-110,0),'Robot':(110,0)},msg=True)
lesson('quiz','03 · Games & stories','Multiplication quiz','Sensing, comparisons and conditionals','Ask stores what the player types in answer. A comparison checks whether it equals the correct value. An if block runs only when that test is true.','Check an answer to 3 × 4.',{'Cat':[[flag(),ask('What is 3 x 4?'),ifcorrect()]]},setup()+[
add('Events','Drag the green flag hat to start.','One start block.',b=0),
add('Sensing','Add “ask … and wait” underneath. Type What is 3 x 4? in the question box.','The light-blue ask block waits for input.',b=1),
add('Control','Snap “if then” below ask. Leave its hexagonal condition empty for now.','The orange if block has an empty test slot.',b=2),
add('Operators','Drag the green equals comparison into the hexagonal hole of if.','The comparison fits inside the condition.',b=2),
add('Sensing','Drag the oval answer reporter into the left box of equals. Type 12 in the right box.','The condition reads answer = 12.',b=2),
add('Looks','Drag say Correct! for 2 seconds inside the if body, not underneath it.','The speech runs only if the condition is true.',b=2),
('stage','Click green flag. Type 12 and press Enter or the checkmark. Run again and enter 10.','12 gives Correct!; 10 gives no response. That is expected for this simple if-only script.')],
'If the answer is 10, should Correct! appear?',['Yes','No'],1,'10 is not equal to 12, so the blocks inside if are skipped.','Try 5 × 4 and update both the question and the correct answer.')
# Point nested steps to the exact palette block, not the enclosing C block.
for item in lessons:
    for step in item['steps']:
        action=step['action']
        if item['id']=='spin':
            if 'clockwise turn' in action: step.update(focus='turn ↻ [90] degrees',child=0)
            if 'wait 1 seconds' in action: step.update(focus='wait [0.25] seconds',child=1)
        if item['id']=='costumes':
            if 'next costume' in action: step.update(focus='next costume',child=0)
            if 'wait 0.3' in action: step.update(focus='wait [0.3] seconds',child=1)
        if item['id']=='quiz':
            if 'hexagonal condition empty' in action: step.update(focus='if < > then')
            if 'equals comparison' in action: step.update(focus='< [ ] = [ ] >')
            if 'oval answer reporter' in action: step.update(focus='answer')
            if 'say Correct!' in action: step.update(focus='say [Correct!] for [2] seconds',child=0)
        if item['id']=='keyboard' and 'separate hat' in action: step.update(focus='when [left arrow] key pressed')
# Save a public curriculum without private information. Strip machine input definitions from the teaching UI.
for lesson in lessons:
    def clean(b):return {'category':b['category'],'label':b['label'],'body':[clean(x) for x in b['body']]}
    for script in lesson['scripts']:
        script['stacks']=[[clean(b) for b in stack] for stack in script['stacks']]
enrichment=json.loads((ROOT/'scripts/scratch-enrichment.json').read_text())
for item in lessons:
    item['deeper']=enrichment[item['id']]
curriculum=json.dumps(lessons,indent=2,ensure_ascii=False)+'\n'
(ROOT/'src/app/pages/scratch/scratch-lessons.json').write_text(curriculum)
(ROOT/'public/scratch-tour/lessons.json').write_text(curriculum)
for name in COSTUMES:
    (OUT/(name.lower()+'.svg')).write_bytes(ASSETS[COSTUMES[name][0]['md5ext']])
print(f'Generated {len(lessons)} lessons and {len(lessons)*2} Scratch 3 project files')
