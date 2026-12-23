'use strict';
// id | group | context | prompt | key | two alternatives | hint | feedback
globalThis.Lesson = (() => {
const past = `
Y01|B|Yesterday we had a little accident.|I ___ (carry) the box downstairs when the bottom suddenly ___ (fall) out.|was carrying / fell|carried / was falling|was carrying / was falling|Which action was already in progress?|I was already on the stairs with the box. Then the bottom fell out.
Y02|S|Yesterday we had a surprise visitor.|The bell ___ (ring) once, so I put down my book and opened the door.|rang|was ringing|ringed|How many times did the bell ring?|One ring started a series of finished actions. The past of ring is rang.
Y03|C|Yesterday the whole street went dark.|What ___ you ___ (do) at the exact moment the lights went out?|were / doing|did / doing|was / doing|What was in progress at that moment?|Ask about an action in progress with were, you and the -ing form.
Y04|B|Our choir missed a visitor yesterday.|We ___ (not hear) the knock because we ___ (sing) so loudly at the time.|didn’t hear / were singing|didn’t heard / were singing|weren’t hearing / sang|Which action was going on during the knock?|The knock was one event. We missed it in the middle of a song. Use hear after didn’t.
Y05|S|Guess where our cat spent yesterday afternoon!|The cat ___ (jump) into the empty box and fell asleep.|jumped|was jump|was jumping|What happened first in this little story?|The cat finished the jump and then fell asleep. Use the simple past for both events.
Y06|C|Yesterday I ran out of wrapping paper.|At six I was still halfway through the job. I ___ (wrap) the last present.|was wrapping|wrapped|were wrapping|Was the job finished at six?|At six the job was in progress. Use was with I and double the p in wrapping.
Y07|S|We found a trail by the door this morning.|Who ___ (leave) these tiny footprints in the snow last night?|left|did left|leaved|Is who the person that did it?|Who is the subject. Use the past form left directly after who.
Y08|C|I remember your call yesterday.|I ___ (not sleep) when you called. I was wide awake.|wasn’t sleeping|didn’t sleeping|weren’t sleeping|What was happening at the time of the call?|The call came at a particular moment. With I, use wasn’t and sleeping.
Y09|B|We heard a crash in the kitchen yesterday.|Dad ___ (drop) a spoon while he ___ (make) hot chocolate.|dropped / was making|was dropping / made|drop / was making|Which event took just a second?|The spoon fell in a second. Dad was in the middle of making a drink.
Y10|S|Yesterday we lost the top of our tree.|___ you ___ (find) the missing star in the end?|Did / find|Did / found|Were / find|Are we asking about the result?|Ask about a finished event with Did and the base form find.
Y11|C|I took a photo at noon yesterday.|In the photo, the children ___ (dance) around the tree.|were dancing|was dancing|were dance|What was happening as I took the photo?|The photo shows an action in progress. Children takes were, then dancing.
Y12|B|Yesterday a guest arrived early.|I ___ (cut) the cake when Ben suddenly ___ (walk) in.|was cutting / walked|was cutting / was walk|were cutting / walked|Which action did Ben interrupt?|The cutting was in progress. Ben walked in during it.
Y13|S|Yesterday we counted our gifts twice.|We ___ (not forget) a single neighbour in the end.|didn’t forget|didn’t forgot|weren’t forget|Did we miss anyone at all?|This is the final result. Use didn’t with forget in its base form.
Y14|C|I saw you halfway up the hill yesterday.|Where ___ you ___ (go) at that moment?|were / going|was / going|did / going|Was the journey in progress?|You were on the way. Put were before you and use going.
Y15|S|We finished the decorations yesterday.|Lily ___ (hang) the last star, then she climbed down.|hung|was hang|hanged|What did Lily finish before coming down?|Use hung for putting a decoration up. It was the first of two finished actions.
Y16|C|We watched the square yesterday afternoon.|At three the musicians were still busy. They ___ (practise) a new song.|were practising|was practising|were practise|Was the practice over at three?|The musicians were still in the middle of practice. They takes were plus practising.
Y17|B|Yesterday our little dog wanted to help.|While we ___ (pack) the gifts, he suddenly ___ (steal) a ribbon.|were packing / stole|were packing / stealed|was packing / stole|What were we busy with when the ribbon disappeared?|Packing took time. The dog took the ribbon in a moment. The past of steal is stole.
Y18|S|I checked the bakery bill from yesterday.|How much ___ the bread ___ (cost) yesterday?|did / cost|did / costed|was / cost|Are we asking about a past price?|Use did before the subject and the base form cost after it.
Y19|C|We were inside during yesterday’s storm.|The twins ___ (not play) outside at that moment. They were safe at home.|weren’t playing|wasn’t playing|didn’t playing|Where were the twins at that moment?|The twins are two people. Use weren’t and playing for that moment.
Y20|B|The pond was busy yesterday.|Eva ___ (skate) across the ice when a button suddenly ___ (come) off her coat.|was skating / came|was skating / comed|were skating / came|Which action took longer?|Eva was already moving. The button came off during the crossing.
Y21|S|Our neighbours helped yesterday evening.|They ___ (bring) six chairs and then went home.|brought|brang|were bring|Which action happened before they went home?|Two actions happened one after the other. The past of bring is brought.
Y22|C|I remember the view at dusk yesterday.|At five, snow ___ (fall) all around us. The storm was only halfway over.|was falling|were falling|was fell|Was the snow still coming down?|It was in progress. Snow takes was, then falling.
Y23|S|Yesterday I sent invitations.|I ___ (write) exactly twelve cards and posted them all.|wrote|was writing|writed|Did I finish all twelve cards?|I finished the cards before posting them. The past of write is wrote.
Y24|C|There was music in the street yesterday.|Why ___ Max ___ (run) when you saw him halfway down the road?|was / running|did / running|were / running|What was Max in the middle of doing?|Max was in motion at that moment. Use was before Max and running after it.
Y25|B|Yesterday we had a small power cut.|The music suddenly ___ (stop) while we ___ (dance).|stopped / were dancing|was stopping / were dance|stopped / was dancing|Which event interrupted the other?|The music stopped in a moment. Our dance was in progress.
Y26|S|My brother tried to bake yesterday.|He ___ (not burn) any of the biscuits this time. Every one was perfect.|didn’t burn|didn’t burnt|wasn’t burn|How did the whole batch turn out?|The biscuits were a success. Use didn’t and the base form burn for the result.
Y27|C|I saw the workers at noon yesterday.|The bridge was still half blue. They ___ (paint) the other half.|were painting|were painted|was painting|Had they finished the bridge yet?|They were in the middle of the job. Use were and painting.
Y28|B|I had a surprise by the door yesterday.|As I ___ (put) on my boots, a letter suddenly ___ (slide) under the door.|was putting / slid|was putting / slided|were putting / slid|What was I doing just before the letter arrived?|My boots were only half on. The letter slid in during that action.
Y29|S|We had a race on the ice yesterday.|Who ___ (win) the race in the end?|won|did won|winned|Are we asking for the final winner?|Who is the subject. Use the simple past won for the result.
Y30|C|You saw our rehearsal yesterday.|I ___ (not sing) at the moment you came in. I was playing the piano.|wasn’t singing|weren’t singing|wasn’t sing|Which activity was in progress when you arrived?|For that moment, use wasn’t with I and the -ing form singing.
`;
const present = `
T01|S|Grandad has a favourite tradition.|Every December, my grandad ___ (make) paper lanterns for our street.|makes|make|is make|Does he do this every year?|This happens each year. Add -s to make for one grandad.
T02|C|The twins are just outside.|Look out of the window! The twins ___ (pull) a tiny sled up the hill.|are pulling|pulls|is pulling|What can you see right now?|It is happening in front of us. Use are pulling for the twins.
T03|B|We have special plans for tonight.|We usually ___ (eat) at home, but tonight we ___ (have) dinner at Grandma’s.|eat / are having|are eating / have|eats / are having|Which part is a habit and which is a plan for tonight?|Eat describes our routine. Are having describes our plan for this evening.
T04|C|Listen to that noise outside!|Why ___ the dog ___ (bark) at that box right now?|is / barking|does / barking|are / barking|Is the sound happening now?|The dog is barking now. Put is before the dog in the question.
T05|S|We all have different tastes.|My sister ___ (not like) orange peel in her tea.|doesn’t like|don’t like|doesn’t likes|Is this a general preference?|For one person use doesn’t and the base form like.
T06|C|Let’s whisper for a minute.|Please be quiet. The baby ___ (sleep) upstairs.|is sleeping|are sleeping|is sleep|Why do we need to whisper now?|The baby is asleep at this moment. Use is and sleeping.
T07|S|Tell me about your winter routine.|How often ___ you ___ (visit) the winter market?|do / visit|does / visit|do / visiting|Are we asking about a regular activity?|Ask about a habit with do, you and the base form visit.
T08|C|My car is parked outside.|I can talk now. I ___ (not drive) at the moment.|am not driving|don’t driving|isn’t driving|Am I behind the wheel right now?|Describe this moment with I am not and driving.
T09|S|This window has a special tradition.|Our neighbours ___ (put) a candle in this window every New Year’s Eve.|put|puts|are put|Does it happen once or every year?|It is a yearly custom. Our neighbours means they, so use put.
T10|B|Mum borrowed something from me.|Mum usually ___ (wear) a red scarf, but today she ___ (wear) mine.|wears / is wearing|is wearing / wears|wear / is wearing|Which scarf is her usual choice?|Wears tells us her habit. Is wearing tells us what we see today.
T11|C|Come and see the kitchen!|Right now I ___ (mix) the dough for our bread.|am mixing|is mixing|am mix|Is the dough ready yet?|For my action in progress, use I am and mixing.
T12|S|Here is our shop timetable.|What time ___ the shop ___ (open) every Monday?|does / open|does / opens|do / open|Is this a regular time?|A timetable is a routine. Use does for the shop and then open.
T13|B|Look at our postman on this snowy day!|He usually ___ (walk), but right now he ___ (ride) a bike.|walks / is riding|walk / is riding|walks / rides|How is today different from usual?|Walks is his usual way to travel. Is riding describes the action we see.
T14|C|My hands are full of presents!|I ___ (not hold) the door right now. Could you open it?|am not holding|don’t holding|am not hold|What is happening at the door now?|Use am not and holding for my action at this moment.
T15|S|We have a rule at home.|We ___ (not open) presents before breakfast on New Year’s Day.|don’t open|doesn’t open|don’t opening|Is this a family rule?|For a regular rule with we, use don’t and the base form open.
T16|C|I can hear a tune outside.|What ___ those children ___ (sing) right now?|are / singing|is / singing|do / singing|Can we hear the song at this moment?|Children means more than one child. Use are before children and singing after it.
T17|S|Our dog loves the snow.|Every morning he ___ (chase) snowballs in the garden.|chases|chase|is chase|Does he do it regularly?|This is a habit. With he, use chases.
T18|B|The pond is closed today.|The girls often ___ (skate) here, but at the moment they ___ (read) at home.|skate / are reading|skates / are reading|skate / read|Which activity is happening now?|Skate is their regular activity. Are reading describes this moment.
T19|C|Look up at the sky!|It ___ (snow) very hard right now.|is snowing|are snowing|snows|Are we talking about the weather this minute?|For the weather we see right now, use it is and snowing.
T20|S|This is our old family recipe.|Our cake ___ (not contain) nuts.|doesn’t contain|don’t contain|doesn’t contains|Is this a fact about the recipe?|Cake is singular. Use doesn’t with the base form contain for a fact.
T21|C|Mia has a brush in her hand.|___ she ___ (paint) a star on the window right now?|Is / painting|Does / painting|Are / painting|Can you see her doing it now?|For this action in progress put Is before she and use painting.
T22|B|Watch my little brother!|He normally ___ (drink) milk, but right now he ___ (try) orange juice.|drinks / is trying|drink / is trying|drinks / tries|What does he usually have?|Drinks is his habit. Is trying describes his drink at this moment.
T23|S|We visit the square every year.|Who usually ___ (bring) the lanterns to the square?|brings|bring|does brings|Who has this regular job?|Who is the subject. For a regular job, use brings.
T24|C|The streets are quiet at the moment.|The buses ___ (not run) right now because of the snow.|aren’t running|isn’t running|aren’t run|Is this a temporary change?|This is temporary. Buses takes aren’t and running.
T25|S|Everyone in our town knows this sound.|The clock ___ (strike) twelve every night.|strikes|strike|is strike|Does this happen every night?|This is a regular event. Add -s for the clock.
T26|B|Our cousins are here for just one week.|They normally ___ (live) in York, but this week they ___ (stay) with us.|live / are staying|lives / are staying|live / is staying|Which place is their usual home?|Live tells us where home is. Are staying is for this short visit.
T27|C|There is a crowd outside the bakery.|Why ___ everyone ___ (wait) outside right now?|is / waiting|are / waiting|does / waiting|Is the crowd there now?|Everyone takes is. Use waiting for the action we see.
T28|S|I love hearing about family traditions.|___ your parents ___ (cook) together every Sunday?|Do / cook|Does / cook|Do / cooks|How often do they do this?|For a regular activity with parents, use Do and the base form cook.
T29|C|Watch the lights by the bridge!|The colours ___ (change) as we speak.|are changing|is changing|are change|Can you see the change happening?|The colours are changing while we talk. Colours is plural.
T30|B|Look at Dad in the bakery!|Dad usually ___ (sell) bread, but right now he ___ (help) in the kitchen.|sells / is helping|sell / is helping|is selling / helps|Which job does Dad usually do?|Sells is his usual job. Is helping is what he is doing now.
`;
const quantifiers = `
Q01|M|Check the delivery list.|How ___ houses are on our route?|many|much|a lot of|Can you count the houses?|Use how many to ask for a number. You can count houses.
Q02|M|The box is full.|There are too ___ oranges in this box. Take two out.|many|much|a lot of|Is oranges a plural noun?|Oranges are countable. Too many means more than we need.
Q03|M|Look up at the tree!|There are so ___ stars that I can’t count them all.|many|much|a lot of|Can you count stars one by one?|Use so many before a plural countable noun like stars.
Q04|M|The two teams are tied.|We have as ___ points as the red team.|many|much|a lot of|Can you count each point?|Use as many … as to compare equal numbers of things.
Q05|M|It’s early at the rink.|There aren’t very ___ people on the ice yet.|many|much|a lot of|Is people singular or plural?|People is the plural of person. Use very many in this negative sentence.
Q06|M|We need a seat for every guest.|How ___ chairs shall we bring?|many|much|a lot of|Could you say one chair, two chairs?|Chairs are countable, so ask how many.
Q07|M|The road is quiet tonight.|We haven’t seen very ___ cars this evening.|many|much|a lot of|Can you give the number of cars?|Cars is a plural countable noun. Use very many after haven’t seen.
Q08|M|Here comes the school bus.|How ___ children are getting off the bus?|many|much|a lot of|What is the plural of child?|Children is plural. Use how many to ask about their number.
Q09|M|The bag won’t close.|I’ve packed too ___ woolly hats.|many|much|a lot of|Can you count hats separately?|Hats are countable. Too many tells us why the bag won’t close.
Q10|M|Save a biscuit for your brother.|How ___ biscuits have you eaten already?|many|much|a lot of|Are we counting whole biscuits?|Use how many with the plural noun biscuits.
Q11|U|Let’s make some hot chocolate.|How ___ milk do we need?|much|many|a lot of|Do we count milk or glasses of milk?|Milk is uncountable. Use how much to ask about the amount.
Q12|U|This tea is too sweet.|I put too ___ sugar in my cup.|much|many|a lot of|Are we counting spoonfuls here?|Sugar is uncountable. Too much means more than we wanted.
Q13|U|We can’t open the gate.|There’s so ___ snow in front of it!|much|many|a lot of|Can you count snow like snowballs?|Snow is uncountable. Use so much before it.
Q14|U|Both bottles are full.|This bottle holds as ___ water as that one.|much|many|a lot of|Are we comparing bottles or water?|Use as much … as to compare equal amounts of water.
Q15|U|Hurry up! The train is coming.|We haven’t got very ___ time left.|much|many|a lot of|Are we counting minutes here?|Time is uncountable here. Use very much for an amount in a negative sentence.
Q16|U|I’d like to buy a sled.|How ___ money do I need to save?|much|many|a lot of|Can you count money in the same way as coins?|Money is uncountable. Ask how much money or how many coins.
Q17|U|Everyone is walking today.|There isn’t very ___ traffic on the bridge.|much|many|a lot of|Is traffic a plural noun?|Traffic is uncountable, so use much after very.
Q18|U|We’re baking bread.|How ___ flour goes into the bowl?|much|many|a lot of|Are we asking about flour or bags of flour?|Flour is uncountable. Ask how much flour.
Q19|U|The baby is asleep.|Please don’t make too ___ noise.|much|many|a lot of|Do we mean the level of sound?|Noise means sound in general here. Use too much.
Q20|U|We want to make a paper star.|How ___ paper is left on the roll?|much|many|a lot of|Do we mean sheets or the material itself?|Paper is a material here, so use how much.
Q21|L|The market is busy today.|How ___ people are here? I can see ___ (lot) shoppers!|many / a lot of|much / a lot of|many / a lot|Can you count people? What goes between lot and shoppers?|Ask how many for a number. Use a lot of before shoppers.
Q22|L|Look at the roof after the storm.|How ___ snow is up there? I see ___ (lot) snow!|much / a lot of|many / a lot of|much / a lot|Can you count snow? What goes between lot and snow?|Ask how much about snow. Use a lot of before the noun.
Q23|L|We’re ready for a feast.|Grandma has made ___ (lot) pancakes.|a lot of|a lot|much|Which word links lot and pancakes?|Use a lot of before a plural noun. Pancakes are countable.
Q24|L|Everyone is thirsty after skating.|We’ve brought ___ (lot) apple juice.|a lot of|many|lot of|Does lot need a word before it?|Juice is uncountable. A lot of starts with a and ends with of.
Q25|L|Our school concert is popular.|How ___ tickets are left? We’ve sold ___ (lot) tickets today.|many / a lot of|much / a lot of|many / a lot|Are tickets countable? What goes before the noun in the answer?|Ask how many about tickets. Use a lot of before the plural noun.
Q26|L|The party starts in two hours.|We have ___ (lot) time but not very ___ chairs.|a lot of / many|a lot of / much|a lot / many|Can you count chairs? Do you need of before time?|A lot of works with time. Use many for the number of chairs.
Q27|L|The post office is busy.|We have ___ (lot) letters. How ___ bags do we need?|a lot of / many|a lot of / much|a lot / many|Which word follows lot? Are bags countable?|Use a lot of before letters. Ask how many to count bags.
Q28|L|Everyone helped in the kitchen.|We had ___ (lot) fun making biscuits.|a lot of|many|a lot|Do you need a linking word before fun?|Fun is uncountable. We often say we had a lot of fun.
Q29|L|The sky is clear tonight.|I can see ___ (lot) stars above the trees.|a lot of|lot of|much|Which small word goes before lot?|Use a lot of for a large number of stars. Remember the article a.
Q30|L|The shops are far apart.|It takes ___ (lot) energy to pull this sled. How ___ water is left?|a lot of / much|a lot of / many|a lot / much|Do we need of before energy? Can you count water?|Use a lot of before energy. Ask how much about water.
`;
const perfect = `
P01|A|The last parcel is on the porch.|We ___ (finish) our deliveries for today.|have finished|has finished|have finish|Which helper goes with we?|Use have with we. Finished is the past participle of finish.
P02|A|Take a look at the empty plate.|Max ___ (eat) all the biscuits!|has eaten|has ate|have eaten|What is the third form of eat?|Use has for Max. The forms are eat, ate, eaten.
P03|A|The door is open now.|I ___ (find) the missing key.|have found|has found|have find|Which form of find follows have?|With I, use have and the past participle found.
P04|A|We still live in this street.|My parents ___ (live) here since 2018.|have lived|has lived|have live|Does the situation continue today?|Since gives the starting point. Use have lived for a situation that continues now.
P05|A|There’s a new snowman by the gate.|Lily ___ (build) it all by herself.|has built|has builded|have built|What is the past participle of build?|Lily takes has. Build becomes built in the present perfect.
P06|A|My little sister is asleep.|She ___ (just go) to bed.|has just gone|has just went|have just gone|Where does just go in the verb phrase?|Put just between has and gone. The past participle of go is gone.
P07|A|We can play outside now.|The snow ___ (stop) at last.|has stopped|have stopped|has stoped|How do you spell the past participle of stop?|Snow takes has. Double the p before adding -ed to stop.
P08|A|That’s my favourite winter story.|I ___ (read) it three times so far.|have read|has read|have readed|Which form of read sounds like red?|The participle read sounds like red. Use have with I.
P09|A|These two are still best friends.|They ___ (know) each other for ten years.|have known|have knew|has known|What form follows have for a continuing state?|For tells us how long. Use have known for a friendship that continues today.
P10|A|Look at the lights in the square!|Someone ___ (turn) them on.|has turned|have turned|has turning|Does someone take have or has?|Someone is singular. Use has turned for the action with a visible result.
P11|N|The clock is still wrong.|We ___ (not fix) it yet.|haven’t fixed|hasn’t fixed|haven’t fix|Which helper agrees with we?|Use haven’t plus fixed. Yet means we still expect it to happen.
P12|N|Ben can’t get into the house.|He ___ (not bring) his key.|hasn’t brought|hasn’t brung|haven’t brought|What is the third form of bring?|He takes hasn’t. Bring becomes brought.
P13|N|I’m waiting for the postman.|My letter ___ (not arrive) yet.|hasn’t arrived|haven’t arrived|hasn’t arrive|Is my letter singular?|Use hasn’t for one letter. The participle of arrive is arrived.
P14|N|The park looks different now.|I ___ (not see) this fountain before.|haven’t seen|haven’t saw|hasn’t seen|Is saw the past participle?|Use have not with I. The forms are see, saw, seen.
P15|N|The twins are still at the rink.|They ___ (not come) home yet.|haven’t come|haven’t came|hasn’t come|Which form comes after haven’t?|The forms are come, came, come. Use haven’t come with they.
P16|N|We’re still waiting for news.|Anna ___ (not write) back since Friday.|hasn’t written|hasn’t wrote|haven’t written|What is the past participle of write?|Use hasn’t written for Anna. Since Friday covers the time up to now.
P17|N|We need to choose our costumes.|We ___ (not decide) what to wear yet.|haven’t decided|haven’t deciding|hasn’t decided|Do we have a decision now?|With we, use haven’t and the participle decided.
P18|N|The dog still looks hungry.|It ___ (not have) its dinner yet.|hasn’t had|hasn’t have|haven’t had|What is the participle of have?|Use hasn’t for it. The main verb have becomes had.
P19|N|All my money is still here.|I ___ (not spend) a single coin today.|haven’t spent|haven’t spended|hasn’t spent|What is the third form of spend?|Today is still in progress. Use haven’t spent with I.
P20|N|The concert is running late.|The musicians ___ (not start) yet.|haven’t started|hasn’t started|haven’t start|Are the musicians one person or several?|The plural subject takes haven’t. Add -ed to start.
P21|Q|Tell me about your winter adventures.|___ you ever ___ (ride) a sled at night?|Have / ridden|Have / rode|Has / ridden|Which form of ride asks about experience?|Put Have before you. The past participle of ride is ridden.
P22|Q|I can’t see Mia anywhere.|Where ___ she ___ (go)?|has / gone|have / gone|has / went|Which helper goes with she?|Use has before she and gone after it. She is still away.
P23|Q|We’re keeping score.|How many stars ___ we ___ (collect) so far?|have / collected|has / collected|have / collect|Who is collecting the stars?|Use have with we and the participle collected for our total up to now.
P24|Q|We need the list for our next stop.|___ Dad ___ (take) it with him?|Has / taken|Has / took|Have / taken|What is the third form of take?|For Dad, start with Has. Use taken after the subject.
P25|Q|You’re very good on the ice!|How long ___ you ___ (be) a skater?|have / been|has / been|have / was|Which form of be follows have?|Use have you been to ask about a state that continues now.
P26|Q|The neighbours promised to help.|___ they ___ (send) a message yet?|Have / sent|Have / sended|Has / sent|Which helper agrees with they?|Use Have before they and the participle sent after it.
P27|Q|That box looks much lighter.|What ___ Leo ___ (put) inside it?|has / put|have / put|has / putted|Does put change in the present perfect?|Put stays the same. Use has before Leo.
P28|Q|Your mittens look familiar.|___ I ___ (meet) you before?|Have / met|Has / met|Have / meeted|What is the participle of meet?|Ask about an earlier experience with Have I met.
P29|Q|The kitchen smells amazing.|What ___ your sisters ___ (make) for us?|have / made|has / made|have / maked|Is the subject singular or plural?|Sisters takes have. The past participle of make is made.
P30|Q|I’m checking the shopping list.|___ Mum ___ (buy) the oranges yet?|Has / bought|Has / buyed|Have / bought|What form of buy belongs after Mum?|Put Has before Mum and use the participle bought.
`;
const simple = `
S01|A|Meet our postman.|He ___ (deliver) letters every morning.|delivers|deliver|delivering|Which ending goes with he?|For a regular action with he, add -s to deliver.
S02|A|Our school is near the park.|We usually ___ (walk) there together.|walk|walks|walking|Does we need an -s ending?|With we, use the base form walk for a routine.
S03|A|The library is busy on Saturdays.|It ___ (close) at six every evening.|closes|close|closing|Which pronoun stands for the library?|Use closes with it for a regular closing time.
S04|A|Sam likes winter sports.|He ___ (go) skating on Fridays.|goes|gos|go|How do you spell go with he?|Add -es to go for one person. He goes skating every Friday.
S05|A|We keep the same seats at dinner.|I always ___ (sit) next to my cousin.|sit|sits|sitting|Who sits next to the cousin?|Use the base form sit with I.
S06|A|Nina helps at home.|She ___ (wash) the cups after breakfast.|washes|washs|wash|What ending follows -sh?|With she, add -es to a verb ending in -sh.
S07|A|There’s a small school by the canal.|My brother ___ (study) English there.|studies|studys|study|What comes just before the y in study?|After a consonant, change y to i and add -es for he.
S08|A|My grandparents love animals.|They ___ (have) two dogs and a cat.|have|has|having|Which form of have goes with they?|Use have with they to talk about pets.
S09|A|Every rider needs a bell.|This sled ___ (have) a silver one.|has|have|haves|Is this sled singular?|One sled takes has. This is the special form of have for it.
S10|A|Here’s a fact about winter.|Water ___ (freeze) at zero degrees Celsius.|freezes|freeze|freezing|Does water take a singular verb?|We use the present simple for facts. Water takes freezes.
S11|N|The road is closed on Sundays.|Buses ___ (not stop) here on Sundays.|don’t stop|doesn’t stop|don’t stops|Can you replace buses with they?|Use don’t with a plural subject and keep stop in its base form.
S12|N|Mia prefers quiet games.|She ___ (not enjoy) noisy parties.|doesn’t enjoy|don’t enjoy|doesn’t enjoys|Which word carries the -s ending?|Doesn’t goes with she. Use the base form enjoy after it.
S13|N|I live very close to school.|I ___ (not need) a bus ticket.|don’t need|doesn’t need|don’t needs|Which helper goes with I?|Use don’t followed by need with I.
S14|N|This café only sells hot drinks.|It ___ (not sell) cakes.|doesn’t sell|don’t sell|doesn’t sells|Which helper goes with it?|For it, use doesn’t and the base form sell.
S15|N|We’re careful on the ice.|We ___ (not skate) on the river in spring.|don’t skate|doesn’t skate|don’t skating|Do we need do or does with we?|Use don’t with we. The verb skate stays in its base form.
S16|N|Our cat likes to stay warm.|He ___ (not go) outside in winter.|doesn’t go|don’t go|doesn’t goes|Does go change after doesn’t?|Use doesn’t with he. The next verb stays go.
S17|N|My neighbours use bikes.|They ___ (not own) a car.|don’t own|doesn’t own|don’t owns|Is the subject one person or several?|They takes don’t followed by the base form own.
S18|N|I make the shopping list.|Dad ___ (not remember) all the prices.|doesn’t remember|don’t remember|doesn’t remembers|Which pronoun can replace Dad?|Dad means he, so use doesn’t with remember.
S19|N|The little shop is cash only.|The owner ___ (not take) cards.|doesn’t take|don’t take|doesn’t takes|Is there one owner here?|Use doesn’t for one owner. Take stays in the base form.
S20|N|We spend our evenings reading.|My sister and I ___ (not watch) TV on weekdays.|don’t watch|doesn’t watch|don’t watches|Can you replace the subject with we?|My sister and I means we. Use don’t watch.
S21|Q|Tell me about your weekends.|What time ___ you usually ___ (get) up?|do / get|does / get|do / gets|Which helper goes before you?|Ask about a routine with do, you and the base form get.
S22|Q|Leo works in the square.|Where ___ he ___ (park) his bike every day?|does / park|do / park|does / parks|Does the main verb need -s after does?|Use does before he and park after it.
S23|Q|I love these little cakes.|___ your aunt ___ (bake) them every week?|Does / bake|Do / bake|Does / bakes|Is your aunt one person?|Start with Does for one aunt. Keep bake in its base form.
S24|Q|We have a new timetable.|When ___ the trains ___ (leave) on Sundays?|do / leave|does / leave|do / leaves|Is trains singular or plural?|Use do with trains and the base form leave.
S25|Q|We’re talking about pets.|___ your dogs ___ (like) the snow?|Do / like|Does / like|Do / likes|Could you use they for the dogs?|For a plural subject, use Do and the base form like.
S26|Q|This clock is very old.|How often ___ it ___ (ring)?|does / ring|do / ring|does / rings|Which helper agrees with it?|Use does before it and the base form ring.
S27|Q|I’m new to this club.|Where ___ we ___ (meet) on Tuesdays?|do / meet|does / meet|do / meets|What comes before we in a question?|Use do with we to ask about a regular meeting.
S28|Q|Mum knows every street in town.|Why ___ she always ___ (carry) a map?|does / carry|does / carries|do / carry|Which word shows that the subject is she?|Does agrees with she. Use carry after always.
S29|Q|Let’s plan our shopping.|How much ___ a bag of oranges ___ (cost)?|does / cost|do / cost|does / costs|Are we asking about one bag or several?|The subject is one bag. Use does and the base form cost.
S30|Q|I’m curious about your family.|___ you and your brother ___ (share) a room?|Do / share|Does / share|Do / shares|How many people are in the subject?|Use Do for you and your brother, then share.
`;
const continuous = `
C01|A|Look at the fox!|He ___ (pull) a heavy box up the hill.|is pulling|are pulling|is pull|What is happening right now?|Use is with he and add -ing to pull.
C02|A|The kitchen smells wonderful.|We ___ (bake) bread at the moment.|are baking|is baking|are bakeing|What happens to the e in bake?|Use are with we. Drop the final e before adding -ing.
C03|A|I can’t answer the phone.|I ___ (carry) two big bags right now.|am carrying|is carrying|am carring|Do you keep the y before -ing?|Use am with I. Keep the y in carrying.
C04|A|Watch the race!|The children ___ (run) towards the finish line.|are running|is running|are runing|How many n’s do you need in running?|Use are for the children. Double the final n before -ing.
C05|A|Look at our class poster.|Lena ___ (draw) a tree on it right now.|is drawing|are drawing|is draw|Is Lena one person?|Use is drawing for Lena’s action in progress.
C06|A|Listen to the music upstairs.|My cousins ___ (play) the piano together.|are playing|is playing|are play|Which form of be agrees with my cousins?|My cousins means they. Use are and playing.
C07|A|Can you see the little dog?|It ___ (lie) in the snow at the moment.|is lying|is lieing|are lying|What happens to -ie before -ing?|Use is with it. Change -ie to y before adding -ing.
C08|A|My boots are wet.|I ___ (sit) by the fire to warm up now.|am sitting|am siting|are sitting|Do we need one t or two?|Use am with I. Double the t in sitting.
C09|A|We have a plan for tomorrow.|We ___ (meet) our teacher at the rink at ten.|are meeting|is meeting|are meet|Which tense can describe a fixed arrangement?|Use are meeting for an arrangement we have already made.
C10|A|It’s the last day of the holiday.|The guests ___ (leave) on the early train tomorrow.|are leaving|is leaving|are leaveing|What happens to the last e in leave?|Use are leaving for this travel plan. Drop the e before -ing.
C11|N|Look at my empty hands.|I ___ (not carry) the parcel now. Dan has it.|am not carrying|isn’t carrying|am not carry|Which form of be follows I?|Use am not and carrying to describe this moment.
C12|N|The lamp is broken.|It ___ (not work) at the moment.|isn’t working|aren’t working|isn’t work|Which negative form goes with it?|For a temporary problem, use isn’t and working.
C13|N|The twins are taking a break.|They ___ (not skate) right now.|aren’t skating|isn’t skating|aren’t skateing|Which form of be goes with they?|Use aren’t with they. Drop the e in skate before -ing.
C14|N|We’re in the wrong queue.|We ___ (not wait) for the bus. We need a taxi.|aren’t waiting|isn’t waiting|aren’t wait|Which helper agrees with we?|Use are not followed by waiting.
C15|N|Leo is busy with his puzzle.|He ___ (not listen) to the radio right now.|isn’t listening|aren’t listening|isn’t listen|Are we talking about this moment?|Use isn’t with he and the -ing form listening.
C16|N|Please take a seat.|I ___ (not use) this chair at the moment.|am not using|am not useing|isn’t using|Which letter disappears from use?|After I am not, use using. Drop the final e.
C17|N|The weather is better now.|It ___ (not rain) any more.|isn’t raining|aren’t raining|isn’t rain|Which form of be describes the weather?|Use it isn’t raining to describe the weather now.
C18|N|The road is closed this week.|The drivers ___ (not use) the bridge this week.|aren’t using|isn’t using|aren’t use|Is this a temporary change for several people?|Use aren’t using with the plural subject drivers.
C19|N|Maya’s on holiday.|She ___ (not study) this week.|isn’t studying|isn’t studing|aren’t studying|Do we keep the y in study?|Use isn’t with she. Keep the y before -ing in studying.
C20|N|Our plans for tonight have changed.|We ___ (not stay) at the hotel tonight.|aren’t staying|isn’t staying|aren’t stay|Which form of be goes with we?|Use aren’t staying for a change of plan. Keep the y before -ing.
C21|Q|You’ve got your phone out.|Who ___ you ___ (call) right now?|are / calling|is / calling|are / call|What comes before you in this question?|Put are before you and use calling for the action now.
C22|Q|Look at those muddy boots!|Where ___ your brother ___ (go) now?|is / going|are / going|is / go|Is your brother one person?|Use is before your brother and going after it.
C23|Q|I can hear little feet upstairs.|___ the children ___ (dance) up there?|Are / dancing|Is / dancing|Are / danceing|Which form of be goes with children?|Use Are with children. Drop the final e in dancing.
C24|Q|There’s a noise outside.|___ the dog ___ (dig) in the snow again?|Is / digging|Are / digging|Is / diging|How do you spell dig with -ing?|Use Is for one dog. Double the g in digging.
C25|Q|We’ve reached a crossroads.|Which way ___ we ___ (turn) now?|are / turning|is / turning|are / turn|What form of be agrees with we?|Put are before we and use turning after it.
C26|Q|I’m on the wrong side of the glass.|What ___ you ___ (write) on the window?|are / writing|is / writing|are / writeing|Does write keep its final e?|Use are with you. Drop the e before adding -ing to write.
C27|Q|Our cat looks very happy.|Why ___ she ___ (roll) in that box?|is / rolling|are / rolling|is / roll|Which form of be goes before she?|Use is she rolling to ask about her action now.
C28|Q|I’m checking my costume in the mirror.|___ I ___ (wear) this hat the right way round?|Am / wearing|Are / wearing|Am / wear|Which form of be can come before I?|Start with Am for I. Use wearing for what you have on now.
C29|Q|The choir has a concert tomorrow.|What ___ they ___ (sing) at the concert?|are / singing|is / singing|are / sing|How can we ask about their arrangement?|Use are they singing to ask about a plan for tomorrow.
C30|Q|Someone is at the door.|___ your friends ___ (come) in now?|Are / coming|Is / coming|Are / comeing|Is friends singular or plural?|Start with Are for your friends. Drop the e in coming.
`;
// Beginner rows: id | picture | context | prompt | key | hint | feedback
const haveGot = `
H01|🐶|My pet|I ___ a dog.|have got|Look at “I”.|Say “I have got”.
H02|🐱|Meet Mia|She ___ a cat.|has got|Look at “she”.|Say “she has got”.
H03|🎒|At school|You ___ a school bag.|have got|Look at “you”.|Say “you have got”.
H04|🚲|Meet Ben|He ___ a bike.|has got|Look at “he”.|Say “he has got”.
H05|🛷|On the hill|We ___ a sled.|have got|Look at “we”.|Say “we have got”.
H06|🐰|My rabbit|It ___ long ears.|has got|Look at “it”.|Say “it has got”.
H07|⚽|At the park|They ___ a ball.|have got|Look at “they”.|Say “they have got”.
H08|🧸|A soft toy|Sam ___ a teddy bear.|has got|How many children? Just Sam.|Sam is one child. Use “has got”.
H09|🖍️|Art time|I ___ six crayons.|have got|Find the word “I”.|Use “have got” with “I”.
H10|🎁|A surprise|Mum ___ a present.|has got|Can you say “she” for Mum?|Mum is one person. Use “has got”.
H11|🧤|Cold hands|You ___ warm gloves.|have got|Look at “you”.|Use “have got” with “you”.
H12|🦊|Look at the fox!|The fox ___ a big tail.|has got|Is it one fox?|One fox means “it”. Use “has got”.
H13|🍎🍎|Snack time|We ___ two apples.|have got|Find the word “we”.|Use “have got” with “we”.
H14|🎩|Our snowman|The snowman ___ a hat.|has got|Can you say “it” for the snowman?|One snowman has got a hat.
H15|🎈|Party time|The children ___ red balloons.|have got|Is it one child or more?|Say “they have got” for the children.
H16|🪁|A windy day|Dad ___ a kite.|has got|Can you say “he” for Dad?|Dad is one person. Use “has got”.
H17|📚|Story time|Tom and Lily ___ new books.|have got|Count the names.|Tom and Lily are two children. Use “have got”.
H18|🐟|In the water|This fish ___ a little tail.|has got|Is it one fish?|Say “it has got a little tail”.
H19|🧩|Game time|My sister and I ___ a puzzle.|have got|Can you say “we” instead?|Say “we have got a puzzle”.
H20|✏️|In class|My friend ___ a pencil.|has got|Is it one friend?|Use “has got” for one friend.
H21|👟|Ready to run|They ___ new shoes.|have got|Look at “they”.|Use “have got” with “they”.
H22|🦆|At the pond|The duck ___ two wings.|has got|How many ducks are there?|One duck has got two wings.
H23|🎨|Let’s paint!|You and I ___ some paint.|have got|Can you say “we” instead?|Say “we have got some paint”.
H24|🎸|Music time|My brother ___ a guitar.|has got|Can you say “he” instead?|My brother means “he”. Use “has got”.
H25|🦁🦁|At the zoo|The lions ___ big paws.|have got|Is there more than one lion?|Say “they have got” for the lions.
H26|🍌|A yellow snack|Ella ___ a banana.|has got|Is Ella one person?|Use “has got” for one girl.
H27|🤖|My new toy|I ___ a robot.|have got|Find the word “I”.|Say “I have got a robot”.
H28|🐘|At the zoo|The elephant ___ big ears.|has got|How many elephants can you see?|One elephant has got big ears.
H29|🍪🍪🍪|In the kitchen|We ___ three biscuits.|have got|Look at “we”.|Say “we have got three biscuits”.
H30|⭐|Well done!|She ___ a gold star.|has got|Find the word “she”.|Use “has got” with “she”.
`;
const articles = `
A01|🐱|My pet|I see ___ cat.|a|Say “cat”. Listen to the first sound.|Cat starts with a k sound. Say “a cat”.
A02|🍎|Snack time|I see ___ apple.|an|Say “apple” slowly.|Apple starts with a vowel sound. Say “an apple”.
A03|🐶|Woof!|It is ___ dog.|a|Listen to the “d” in “dog”.|Dog starts with a consonant sound. Say “a dog”.
A04|🥚|Breakfast|I want ___ egg.|an|Listen to the start of “egg”.|Egg starts with a vowel sound. Say “an egg”.
A05|📖|Story time|Here is ___ book.|a|Listen to the “b” in “book”.|Book starts with a consonant sound. Say “a book”.
A06|🍊|Fruit time|This is ___ orange.|an|Say “orange” slowly.|Orange starts with a vowel sound. Say “an orange”.
A07|🚌|On the road|Look! It’s ___ bus.|a|Say “bus”. What sound comes first?|Bus starts with a b sound. Say “a bus”.
A08|🐘|At the zoo|Is that ___ elephant?|an|Say “elephant” slowly.|Elephant starts with a vowel sound. Say “an elephant”.
A09|🎁|A surprise|This is ___ gift.|a|Listen to the “g” in “gift”.|Gift starts with a consonant sound. Say “a gift”.
A10|☂️|Rainy day|I need ___ umbrella.|an|Listen to the start of “umbrella”.|Umbrella starts with a vowel sound. Say “an umbrella”.
A11|🦊|In the snow|Can you see ___ fox?|a|Listen to the “f” in “fox”.|Fox starts with a consonant sound. Say “a fox”.
A12|🦉|In the tree|I see ___ owl.|an|Say “owl”. What sound comes first?|Owl starts with a vowel sound. Say “an owl”.
A13|✏️|In my bag|I have ___ pencil.|a|Say “pencil” slowly.|Pencil starts with a p sound. Say “a pencil”.
A14|🐜|So small!|It’s ___ ant.|an|Say “ant”. Listen to the first sound.|Ant starts with a vowel sound. Say “an ant”.
A15|🚂|At the station|Here comes ___ train.|a|Listen to the “t” in “train”.|Train starts with a consonant sound. Say “a train”.
A16|🍦|A cold treat|Can I have ___ ice cream?|an|Listen to the start of “ice”.|Ice starts with a vowel sound. Say “an ice cream”.
A17|🍌|Fruit time|Would you like ___ banana?|a|Say “banana”. What sound comes first?|Banana starts with a b sound. Say “a banana”.
A18|🐙|In the sea|Look! It’s ___ octopus.|an|Say “octopus” slowly.|Octopus starts with a vowel sound. Say “an octopus”.
A19|🧸|My toy box|I have ___ teddy bear.|a|Listen to the first word, “teddy”.|Teddy starts with a t sound. Say “a teddy bear”.
A20|🦅|In the sky|Is it ___ eagle?|an|Say “eagle”. Listen to the first sound.|Eagle starts with a vowel sound. Say “an eagle”.
A21|🍏|A green snack|I want ___ green apple.|a|Listen to “green” first.|Green comes first. Say “a green apple”.
A22|🏀|At the park|I see ___ orange ball.|an|Which word comes first, “orange” or “ball”?|Orange starts with a vowel sound. Say “an orange ball”.
A23|🐘|At the zoo|That is ___ big elephant.|a|Listen to “big” first.|Big starts with a b sound. Say “a big elephant”.
A24|🚗|In the garage|This is ___ old car.|an|Listen to “old” first.|Old starts with a vowel sound. Say “an old car”.
A25|☂️|Rainy day|Is this ___ new umbrella?|a|Which word comes first, “new” or “umbrella”?|New comes first. Say “a new umbrella”.
A26|📦|Nothing inside!|It’s ___ empty box.|an|Listen to “empty” first.|Empty starts with a vowel sound. Say “an empty box”.
A27|⛄|In the snow|Let’s make ___ snowman!|a|Say “snowman” slowly.|Snowman starts with an s sound. Say “a snowman”.
A28|🏝️|In the sea|I can see ___ island.|an|Listen to the start of “island”.|Island starts with a vowel sound. Say “an island”.
A29|🪁|Look up!|Is that ___ kite?|a|Say “kite”. What sound comes first?|Kite starts with a k sound. Say “a kite”.
A30|👂|My face|This is ___ ear.|an|Say “ear” slowly.|Ear starts with a vowel sound. Say “an ear”.
`;
const be = `
E01|😊|Big smile|I ___ happy.|am|Look at “I”.|Say “I am happy”.
E02|🐇|My rabbit|It ___ white.|is|Look at “it”.|Say “it is white”.
E03|👋|Hello!|You ___ my friend.|are|Look at “you”.|Say “you are my friend”.
E04|🎂|My birthday|I ___ seven today.|am|Look at the first word.|Use “am” with “I”.
E05|⚽|Meet Max|He ___ good at football.|is|Look at “he”.|Use “is” with “he”.
E06|🛷|On the hill|We ___ ready!|are|Look at “we”.|Say “we are ready”.
E07|🥶|In the snow|I ___ cold.|am|Who feels cold? Look at “I”.|Say “I am cold”.
E08|👧|Meet Lily|She ___ my sister.|is|Look at “she”.|Say “she is my sister”.
E09|🐥🐥|Baby birds|They ___ small.|are|Look at “they”.|Say “they are small”.
E10|😴|Bedtime|I ___ sleepy.|am|Find the word “I”.|Say “I am sleepy”.
E11|🍎|Fruit time|The apple ___ red.|is|How many apples? Just one.|Use “is” for one apple.
E12|🧤|Winter clothes|My gloves ___ warm.|are|One glove or two?|Say “my gloves are warm”.
E13|🏠|After school|I ___ at home.|am|Look at the first word.|Use “am” after “I”.
E14|🐱|Where’s my cat?|The cat ___ on the bed.|is|Can you say “it” for the cat?|One cat is on the bed.
E15|👟👟|My shoes|Where ___ my shoes?|are|Are we looking for one shoe or two?|Use “are” for two shoes.
E16|🎨|Art time|I ___ good at drawing.|am|Find the word “I”.|Say “I am good at drawing”.
E17|❄️|A winter day|It ___ not hot.|is|Look at “it” before the gap.|Say “it is not hot”.
E18|🚌|On the bus|We ___ not at school yet.|are|Look at “we” before the gap.|Say “we are not at school yet”.
E19|🦁|A brave lion|I ___ not scared.|am|Look at “I” before the gap.|Say “I am not scared”.
E20|🐕|Where’s my dog?|___ he in the garden?|Is|Look at “he” after the gap.|Turn “he is” into “Is he…?”
E21|🧒|Let’s play!|___ you ready?|Are|Look at “you” after the gap.|Turn “you are” into “Are you…?”
E22|🍽️|After lunch|I ___ not hungry.|am|Find the word “I”.|Say “I am not hungry”.
E23|🎁|A present|___ this for me?|Is|This means one thing.|Turn “this is” into “Is this…?”
E24|🌟🌟|In the sky|The stars ___ bright.|are|One star or lots of stars?|Use “are” for lots of stars.
E25|⏰|At the door|___ I late?|Am|Look at “I” after the gap.|Turn “I am” into “Am I…?”
E26|🌳|In the park|The tree ___ tall.|is|One tree or two?|Use “is” for one tree.
E27|📚|In my bag|The books ___ heavy.|are|Can you say “they” for the books?|Say “the books are heavy”.
E28|🏆|At the finish|___ I first?|Am|Who is asking? Look at “I”.|Put “Am” before “I” in a question.
E29|🐻|At the zoo|Where ___ the bear?|is|How many bears? Just one.|Use “is” for one bear.
E30|🤝|Best friends|Ben and Mia ___ friends.|are|Count the names.|Ben and Mia are two people. Use “are”.
`;
function parse(source) {
  return source.trim().split('\n').map(line => {
    const [id,kind,context,prompt,key,a,b,hint,why]=line.split('|');
    return {id,kind,context,prompt,key,answers:key.split(' / '),options:[key,a,b],hint,why};
  });
}
function beginner(source,forms,talk){
  const capital=s=>s[0].toUpperCase()+s.slice(1);
  const bank=source.trim().split('\n').map(line=>{
    const [id,picture,context,prompt,key,hint,why]=line.split('|');
    const choices=prompt.startsWith('___')?forms.map(capital):forms;
    const options=[key,...choices.filter(o=>o!==key)];
    return {id,picture,context,prompt,key,kind:key.toLowerCase(),answers:[key],options,hint,why};
  });
  return {title:forms.map(capital).join(' / '),beginner:true,bank,talk};
}
const topics={
  Past:{title:'Past Simple vs Past Continuous',bank:parse(past),
    talk:['What were you doing when the lights came on?','What happened on your way to the square?']},
  Present:{title:'Present Simple vs Present Continuous',bank:parse(present),
    talk:['What are the people doing now?','How does your family usually celebrate New Year?']},
  Quantifiers:{title:'Many / Much / A lot of',bank:parse(quantifiers),
    talk:['How many houses did you visit?','How much snow is there in the town? Use “a lot of” in your answer.']},
  PresentPerfect:{title:'Present Perfect',bank:parse(perfect),
    talk:['Have you ever ridden a sled?','What have you done to help the town today?']},
  PresentSimple:{title:'Present Simple',bank:parse(simple),
    talk:['What do you usually do on a snowy day?','How does your best friend spend the winter holidays?']},
  PresentContinuous:{title:'Present Continuous',bank:parse(continuous),
    talk:['What is happening in the square now?','Imagine you are at the ice rink. What are you doing?']},
  HaveGot:beginner(haveGot,['have got','has got'],
    ['What have you got in your bag?','What has the fox got on his sled?']),
  Articles:beginner(articles,['a','an'],
    ['What can you see in the sky? Use “a”.','What fruit can you name with “an”?']),
  AmIsAre:beginner(be,['am','is','are'],
    ['How are you today?','What colour is the fox?'])
};
const banks=Object.fromEntries(Object.entries(topics).map(([id,topic])=>[id,topic.bank]));
function shuffle(items) {
  const arr=[...items];
  for(let i=arr.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}
function plan({grammar,houses,practice}) {
  const pool=shuffle(banks[grammar]), picked=[];
  const kinds=[...new Set(pool.map(q=>q.kind))];
  const take=test=>{
    const index=pool.findIndex(test);
    if(index<0)throw new Error('Missing question in '+grammar);
    picked.push(pool.splice(index,1)[0]);
  };
  if(!topics[grammar].beginner){
    take(q=>q.prompt.includes('?'));
    take(q=>q.prompt.includes('(not ')||q.prompt.includes('n’t'));
  }
  const count=kind=>picked.filter(q=>q.kind===kind).length;
  while(picked.length<houses){
    if(kinds.includes('B')){
      const kind=count('B')<Math.round(houses*.3)?'B':count('C')<count('S')?'C':'S';
      take(q=>q.kind===kind);
    }else{
      // Give each group or beginner answer an equal share of the route.
      const fewest=Math.min(...kinds.map(count));
      take(q=>count(q.kind)===fewest);
    }
  }
  const first=Math.random()<.5?0:1;
  const formats=shuffle(picked.map((_,i)=>(i+first)%2?'Choose':'Type'));
  return shuffle(picked).map((q,i)=>({...q,mode:practice==='Mixed'?formats[i]:practice,options:shuffle(q.options)}));
}
function normalize(text,expected='') {
  return text.toLowerCase().replace(/[‘’ʼ]/g,"'").trim().replace(/\s+/g,' ')
    .replace(/\s*'\s*/g,"'").replace(/\b(did|do|does|was|were|is|are|has|have)n't\b/g,'$1 not')
    .replace(/^'m\b/,'am').replace(/^'re\b/,'are').replace(/^'ve\b/,'have')
    .replace(/^'s\b/,/^has\b/i.test(expected)?'has':'is');
}
return {topics,banks,plan,shuffle,normalize};
})();
