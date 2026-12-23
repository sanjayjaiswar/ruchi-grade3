import type { TeachingImage } from './social-studies.lessons';
import { SOCIAL_STUDIES_READINESS } from './social-studies.readiness';
import type { StudySource } from './social-studies.readiness-types';

export interface SocialStudiesStory {
  kind: 'map' | 'process' | 'comparison' | 'timeline';
  title: string;
  hook: string;
  picture: TeachingImage & { source: StudySource };
  observations: { title: string; text: string }[];
  question: string;
  answer: string;
}

function story(
  code: string, content: Omit<SocialStudiesStory, 'picture'>, alt: string,
  caption: string, evidence: (code: string) => StudySource | undefined
): SocialStudiesStory {
  return {
    ...content,
    picture: {
      url: `/assets/social-studies/lesson-illustrations/${code}.svg`, alt, caption,
      credit: 'Original Grade 3 Learning Studio diagram',
      source: evidence(code) ?? SOCIAL_STUDIES_READINESS[code].sources[0]
    }
  };
}

/** Concept diagrams depict relationships, not historical photographs or facsimiles. */
export const SOCIAL_STUDIES_STORIES: Record<string, SocialStudiesStory> = {
  '3.1.1': story('3.1.1', {
  "kind": "map",
  "title": "Two ridges, one valley, one river",
  "hook": "Put a finger on San José. Which way would you trace the river to get to the bay?",
  "observations": [
    {
      "title": "Across the valley",
      "text": "Santa Cruz Mountains are to the west; Diablo Range is to the east. San José is on the lower land between them."
    },
    {
      "title": "Downstream to the bay",
      "text": "Follow the blue line north. The Guadalupe River runs past San José and reaches San Francisco Bay through Alviso Slough."
    }
  ],
  "question": "How would you explain to a friend where San José is without naming a street?",
  "answer": "It sits in the Santa Clara Valley between the Santa Cruz Mountains and the Diablo Range. The Guadalupe River passes through the city on its way north to the bay."
}, "Santa Cruz Mountains on the west, Diablo Range on the east, San José in the valley and the Guadalupe River flowing north toward the bay.", "A direction map, not a map for measuring distance. North is up.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === 'river')?.source),
  '3.1.2': story('3.1.2', {
  "kind": "process",
  "title": "The marsh plan that changed",
  "hook": "What should builders do if they discover part of an old village where they planned to work?",
  "observations": [
    {
      "title": "The first plan",
      "text": "The project would rebuild a marsh at Crissy Field. People were planning where the land and water would meet."
    },
    {
      "title": "The discovery",
      "text": "Evidence of a seasonal Yelamu village meant the land held history as well as water. The National Park Service consulted Ohlone community members and archaeologists."
    },
    {
      "title": "The change",
      "text": "The project could still rebuild the marsh, but the plan changed to protect the village site."
    }
  ],
  "question": "What changed first: the evidence people had, or the final design?",
  "answer": "The evidence came first. After people learned about the village and consulted others, they changed the design."
}, "The marsh plan, archaeological evidence of a Yelamu village, and the redesign that protected the site.", "Sketch of the decision at Crissy Field. It does not show the site’s exact position or the actual construction plan.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes[0]?.source),
  '3.2.1': story('3.2.1', {
  "kind": "comparison",
  "title": "Look at a basket. Listen to a community.",
  "hook": "A picture can show how someone carried a basket. What would you need to learn who people are and how traditions continue?",
  "observations": [
    {
      "title": "An object in use",
      "text": "Linda Yamane’s illustration shows a back basket. The National Park Service account describes willow baskets used for carrying food. That evidence helps explain work and materials."
    },
    {
      "title": "A community speaking now",
      "text": "The Muwekma Ohlone Tribe’s own account explains family connections to earlier Bay Area communities. Tamien Nation describes teaching basketmaking today. Name each community rather than treating their accounts as interchangeable."
    }
  ],
  "question": "Which would you use to support the claim that tribal traditions continue today?",
  "answer": "Use the present-day account from the community about people teaching skills now. A picture of past work alone cannot show who is teaching a skill today."
}, "A basket sketch marked object evidence, beside an open book marked community account.", "These are two different kinds of evidence. The basket sketch is an illustration, not a photograph or a drawing of a particular artifact.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes[0]?.source),
  '3.2.2': story('3.2.2', {
  "kind": "process",
  "title": "From tule reeds to a boat",
  "hook": "Reeds grew near the water. That did not make them boats. Put the missing work in the middle.",
  "observations": [
    {
      "title": "Material",
      "text": "Tule reeds were available in wetlands. They were one resource, not a finished tool."
    },
    {
      "title": "Know-how",
      "text": "People selected and bundled the reeds to make a boat. The skill belongs in the explanation as much as the plant does."
    },
    {
      "title": "Useful result",
      "text": "A boat helped people travel on the bay, fish, and hunt. Check whether the object’s use fits the setting."
    }
  ],
  "question": "Try the same three-part explanation for acorn food. Which part would a statement about autumn alone leave out?",
  "answer": "Autumn helps explain when acorns were available. It leaves out what people knew about gathering and preparing them for food."
}, "Reeds grow by water, people bundle the reeds, and the finished boat moves on the water.", "An explanatory sketch of the material, human skill, and use. Look at Linda Yamane’s attributed illustration in the lesson for a source image.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === 'water-travel')?.source),
  '3.2.3': story('3.2.3', {
  "kind": "comparison",
  "title": "A constitution is not an organization chart for every tribe",
  "hook": "Compare two questions: How does one tribal government make decisions? How can it work with other governments?",
  "observations": [
    {
      "title": "Inside the Tribal Nation",
      "text": "The Federated Indians of Graton Rancheria publish their constitution and Tribal Council responsibilities. One explains the structure; the other shows elected leaders’ work, including economic development."
    },
    {
      "title": "Between governments",
      "text": "The federal government has a government-to-government relationship with federally recognized tribes. Tribes and states can cooperate on a shared issue. An agreement does not turn one government into a department of another."
    }
  ],
  "question": "If the question is who has authority inside this Tribal Nation, which evidence would you start with?",
  "answer": "Start with the constitution for how the government is organized. Use the council’s information to see the work it does; do not substitute an outside agreement for the tribe’s own governing document."
}, "Graton Rancheria is shown with its own governing document and Tribal Council, and with separate relationships to federal and state governments.", "Two views of a named tribal government. The lines show governing relationships, not who outranks whom.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === 'constitution')?.source),
  '3.2.4': story('3.2.4', {
  "kind": "timeline",
  "title": "Native communities before, during, and after colonial settlement",
  "hook": "When someone starts the story at a Spanish mission, what part have they left out?",
  "observations": [
    {
      "title": "Before the missions",
      "text": "Native peoples already lived in their Bay Area homelands. The story of these communities did not begin when Spanish settlers arrived."
    },
    {
      "title": "When missions changed life",
      "text": "Colonial missions and military settlement affected Native communities. A record from a mission can report events through the writer’s eyes; it cannot speak for everyone."
    },
    {
      "title": "Communities today",
      "text": "Tamien Nation describes teaching cultural practices today. This is present-day evidence, not a guess based on a historic record."
    }
  ],
  "question": "Why is an old mission record not enough by itself to tell the whole story?",
  "answer": "It comes from one place, time, and point of view. Add a Native community’s own account to understand what the record leaves out, including life today."
}, "Three linked eras: established Native homelands, Spanish colonial changes, and Native communities continuing today.", "Three broad periods, not equally spaced dates. This is a teaching diagram, not an image of the events.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === 'continuing')?.source),
  '3.3.1': story('3.3.1', {
  "kind": "timeline",
  "title": "Arrivals and what people built afterward",
  "hook": "A route can show how people arrived. A building can show what a community did next.",
  "observations": [
    {
      "title": "1776 to 1777",
      "text": "The Anza expedition crossed a region where Native communities already lived. Spanish settlers established a farming pueblo in 1777. An expedition and a settlement are not the same event."
    },
    {
      "title": "1888",
      "text": "San José’s Ng Shing Gung had a religious altar and space for cultural learning. One building helps us discover more than one kind of contribution."
    },
    {
      "title": "2025 to 2030",
      "text": "The city’s welcoming plan documents that helping newcomers feel included is still a public issue. It does not tell us why each person moved."
    }
  ],
  "question": "Which source would tell you more about how one Chinese community shared culture and beliefs?",
  "answer": "Start with the museum’s evidence about Ng Shing Gung. A classroom for cultural learning and a religious altar support different claims about the same building."
}, "A timeline from the Anza expedition to a farming pueblo, then Ng Shing Gung and a modern welcoming plan.", "Selected episodes in San José’s history. The spacing is not proportional, and these are not the only arrivals.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === '1888')?.source),
  '3.3.2': story('3.3.2', {
  "kind": "process",
  "title": "Follow the fruit beyond the orchard",
  "hook": "A peach can spoil before reaching a faraway shop. What did a cannery change?",
  "observations": [
    {
      "title": "Orchard",
      "text": "Land, water, and farm work help produce a crop. Growing the fruit does not solve the problem of getting it farther away before it spoils."
    },
    {
      "title": "Cannery",
      "text": "An enterprise brings together workers’ skills, equipment, and money to preserve and pack the harvest. A machine the owner bought is private property; the people using it are not."
    },
    {
      "title": "Wider markets",
      "text": "Packed fruit could travel farther. The factory did not replace the farm: the two stages depended on each other."
    }
  ],
  "question": "Which part of the chain helps the crop reach more markets, and why?",
  "answer": "Preserving and packing the fruit makes it possible for it to travel farther without spoiling as quickly. Transport then moves it to customers."
}, "Orchards supply fruit, a cannery preserves and packs it, and transport carries it to customers.", "A supply-chain sketch based on the local cannery exhibit, not an inventory of one factory or a specific dated shipment.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === 'grow')?.source),
  '3.3.3': story('3.3.3', {
  "kind": "timeline",
  "title": "Three points in time, three different sources",
  "hook": "If an old drawing shows streets, can it also tell us why the town was founded?",
  "observations": [
    {
      "title": "1777 · A written record",
      "text": "The archive’s Pueblo Papers background helps explain why Spanish settlers started a farming pueblo. It is not evidence that nobody lived here before."
    },
    {
      "title": "1869 · A bird’s-eye view",
      "text": "The drawing lets us point to streets and buildings the artist pictured. It cannot tell us every resident’s purpose or how much of the town was left out."
    },
    {
      "title": "1962 · A later change",
      "text": "The city’s park history records Emma Prusch’s gift of the property. This is a later change in how local land was owned and used."
    }
  ],
  "question": "Which source fits “I can see streets in San José in 1869”? Which goes with the park gift?",
  "answer": "Use the 1869 drawing for streets that the artist pictured. Use the park history for the gift; an older drawing could not record a 1962 action."
}, "1777 dated record, 1869 bird’s-eye drawing, and 1962 gift of the farm property, each paired with its evidence type.", "These dates support different claims about the same community. The icons are sketches; look for the attributed 1869 image in the lesson.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.label.includes('1869'))?.source),
  '3.4.1': story('3.4.1', {
  "kind": "comparison",
  "title": "A fair classroom rule and the Constitution",
  "hook": "“Return the tablet so everyone gets a turn” and “We the People” both concern group life. Are they the same kind of rule?",
  "observations": [
    {
      "title": "A classroom rule",
      "text": "A group may agree to return a shared tablet after a turn. The reason is concrete: the next child needs a chance to use it. A fair response can include hearing what happened."
    },
    {
      "title": "A governing framework",
      "text": "The Constitution organizes the national government. The Bill of Rights protects freedoms and fair procedures, even for someone accused of breaking a law."
    }
  ],
  "question": "Why would a classroom rule about a tablet not be written into the U.S. Constitution?",
  "answer": "It solves a local classroom problem. The Constitution defines how the national government works and what its power is, not the routine for equipment in one room."
}, "A classroom tablet and timer beside a Constitution page representing different kinds of rules.", "The classroom rule is invented; the Constitution is a real document. The icons are not facsimiles.", code => SOCIAL_STUDIES_READINESS[code].evidence[0]?.source),
  '3.4.2': story('3.4.2', {
  "kind": "process",
  "title": "From noticing a problem to being heard",
  "hook": "The group is ready to decide. One person hasn’t spoken yet. What can you do before the decision?",
  "observations": [
    {
      "title": "Listen",
      "text": "Invite the person who has not spoken to tell you what they need. A decision about a shared place affects more than the loudest person."
    },
    {
      "title": "Check",
      "text": "Describe the problem accurately. In a fictional crossing example, point to the crossing and explain when it is hard to use; do not guess what everyone thinks."
    },
    {
      "title": "Ask",
      "text": "Tell a person who can act what you want to change and why. San José library supporters once asked their City Council to create a tax-supported library."
    }
  ],
  "question": "What makes “Please look at this crossing; here is what we noticed” stronger than “Fix everything!”?",
  "answer": "It names a specific problem and gives evidence, so someone can check the concern and decide what could help."
}, "Listening, checking facts, and making a thoughtful request shown as related actions.", "Illustrated participation habits. These are imagined steps for making a thoughtful request, not formal lawmaking steps.", code => SOCIAL_STUDIES_READINESS[code].evidence[1]?.source),
  '3.4.3': story('3.4.3', {
  "kind": "timeline",
  "title": "One landmark, two dates",
  "hook": "A marker is new enough that someone could remember it being made. The event it remembers happened long before. Which date goes with which?",
  "observations": [
    {
      "title": "1777 · What happened",
      "text": "Spanish settlers founded the pueblo. Native communities were already here; the date is not the beginning of local history."
    },
    {
      "title": "1997 · What was made",
      "text": "Artists created the memorial much later. Visitors can study the artwork as evidence of how people chose to remember the event."
    }
  ],
  "question": "How can a landmark, a flag, and the Constitution tell three different kinds of stories?",
  "answer": "A landmark can remember a place or event. Parts of a flag can stand for ideas or groups. A governing document can name shared purposes and explain how government is organized."
}, "1777 event and 1997 memorial connected by a 220-year span.", "San José example. This sketch is not a likeness of the actual memorial. The city’s source documents the event date and the artwork date.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes[0]?.source),
  '3.4.4': story('3.4.4', {
  "kind": "comparison",
  "title": "One park rule, three different jobs",
  "hook": "Imagine the city adopts a park rule. Who can decide the rule, who puts it into practice, and who hears a legal dispute?",
  "observations": [
    {
      "title": "Make the rule",
      "text": "San José City Council adopts city laws. A council vote is not the same thing as putting up a sign."
    },
    {
      "title": "Carry it out",
      "text": "The city manager oversees the staff who put city policies into practice. Staff can arrange signs that tell visitors what to do."
    },
    {
      "title": "Apply it in a case",
      "text": "If a legal dispute comes before the Superior Court, it applies the law to that case. It is a state court serving Santa Clara County, not part of City Hall."
    }
  ],
  "question": "The sign is missing. Is that automatically a question for the court?",
  "answer": "No. Putting up signs is part of carrying out a policy. Courts handle cases that come before them; a missed sign is not automatically a case."
}, "Parallel panels show a city council adopting a rule, city staff posting a sign, and a state court if a dispute reaches it.", "The park rule is invented. The jobs and institutions are real. The case panel is conditional: court review is not an automatic step for every rule.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === 'judicial')?.source),
  '3.4.5': story('3.4.5', {
  "kind": "comparison",
  "title": "Two ways governments take part",
  "hook": "Compare a state’s senators working on federal laws with a tribal nation working alongside a national park agency.",
  "observations": [
    {
      "title": "Representation",
      "text": "California and Oregon are U.S. states. Each state has two senators who work on national laws in Congress."
    },
    {
      "title": "Partnership",
      "text": "The Federated Indians of Graton Rancheria is a sovereign tribal nation. Its Point Reyes partnership with the National Park Service includes cultural protection and land stewardship."
    }
  ],
  "question": "Does working with a federal agency make a Tribal Nation a state? Name the difference.",
  "answer": "No. Representation in Congress is one way a state participates. The Point Reyes agreement is a partnership between distinct governments."
}, "States send senators to Congress; Graton Rancheria’s own government partners with the National Park Service.", "Lines show two different relationships. They do not put California or a Tribal Nation above or below one another.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === 'graton')?.source),
  '3.4.6': story('3.4.6', {
  "kind": "comparison",
  "title": "Different actions, real risks",
  "hook": "What is more useful than saying “Harriet Tubman and Frederick Douglass were brave”? Name what each chose to do and what danger each faced.",
  "observations": [
    {
      "title": "Tubman · returned to help",
      "text": "After escaping slavery in 1849, Tubman returned to help family and friends escape. Going back put her at risk of capture. People and networks supported the work."
    },
    {
      "title": "Douglass · published testimony",
      "text": "After escaping slavery, Douglass published an autobiography in 1845. Naming people and places made the testimony specific and put him at risk of recapture."
    }
  ],
  "question": "Why doesn’t “They were famous” explain what either person contributed?",
  "answer": "Fame doesn’t tell us what someone did. Tubman helped others escape; Douglass put his experience into words to oppose slavery. Each action came with a different risk."
}, "A journey path for Tubman’s returns and pages for Douglass’s autobiography, contrasted as different actions for freedom.", "The path and book are visual symbols, not claims about the equipment used on an escape journey or a photograph of either person.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === 'tubman-returns')?.source),
  '3.5.1': story('3.5.1', {
  "kind": "comparison",
  "title": "Milk is a good. Reading help is a service.",
  "hook": "Imagine leaving a dairy with milk and leaving a library with better ideas for a project. What was produced in each place?",
  "observations": [
    {
      "title": "Past · Dairy goods",
      "text": "Milk is something a person can take away. Water comes from nature, someone does the work, and a pail is a tool used to produce it."
    },
    {
      "title": "Now · Library help",
      "text": "A librarian helps you find information. The useful action is a service. People do the work; books and computers are tools that help them do it."
    }
  ],
  "question": "A gardener uses rain, a shovel, and their effort. Which is the capital resource?",
  "answer": "The shovel is the capital resource because it is a made tool used to do the work. Rain is natural, and the effort is a human resource."
}, "Milk and reading help compared by three inputs: natural resources, people’s work, and tools.", "Resource examples are a teaching model, not a historical inventory. Prusch’s dairy and San José’s library services are documented in the lesson.", code => SOCIAL_STUDIES_READINESS[code].visual.nodes.find(node => node.id === 'past-good')?.source),
  '3.5.2': story('3.5.2', {
  "kind": "comparison",
  "title": "Same store, different origins",
  "hook": "One shop in San José sells bread, a chair, a toy, and a backpack. Does that make all four goods local?",
  "observations": [
    {
      "title": "Read the made-in line",
      "text": "The bread was baked in San José. The chair was made in Portland, Oregon. The toy was made in Tokyo, Japan. For this example, San José means local, and Japan means abroad."
    },
    {
      "title": "Keep unknown as unknown",
      "text": "The backpack label says only “Sold in San José.” That identifies a shop location, not a factory. Leave origin unknown until a source gives it."
    }
  ],
  "question": "One label says “Made in Portland; sold in San José.” Which place decides whether the item was made locally?",
  "answer": "Portland decides origin because it is the production place. Selling the chair in San José does not change where it was made."
}, "Four example labels show San José, Portland, Tokyo, and an unknown production location; all goods are sold in San José.", "These labels are invented for learning. They show where a product was made when stated, not where all its materials came from.", code => undefined),
  '3.5.3': story('3.5.3', {
  "kind": "comparison",
  "title": "One free period, three good ideas",
  "hook": "Maya has 20 minutes. She wants to read, draw, or do a puzzle. Each needs all 20 minutes. How does a choice rule out another choice?",
  "observations": [
    {
      "title": "What Maya gains",
      "text": "Reading is her first choice because she wants to find out how the story ends. It uses all 20 minutes."
    },
    {
      "title": "What she gives up",
      "text": "Drawing is her second choice. It is what she would do instead of reading if reading were not available, so drawing is the opportunity cost. No money needs to change hands."
    }
  ],
  "question": "Why isn’t her opportunity cost “drawing plus the puzzle”?",
  "answer": "The two together would take 40 minutes. The opportunity cost is the next-best thing she could actually do with those same 20 minutes."
}, "One twenty-minute period points to reading first, drawing second, and a puzzle third.", "This is a fictional example. It shows Maya’s preferences, not the one best choice for everyone.", code => undefined),
  '3.5.4': story('3.5.4', {
  "kind": "process",
  "title": "Same ruler, new skill",
  "hook": "Ari opens a lesson, practices, and measures something new. Which moment shows what Ari can now do?",
  "observations": [
    {
      "title": "Before",
      "text": "Ari lines up a strip with the end of the ruler instead of the zero mark. The ruler has not failed; Ari hasn’t yet found where measuring starts."
    },
    {
      "title": "Practice",
      "text": "Ari learns to look for zero, lines one end up with that mark, and counts to the other end in centimeters."
    },
    {
      "title": "After",
      "text": "On a different strip, Ari lines it up and explains the reading without copying. The ruler is the tool; knowing how to measure is the new skill."
    }
  ],
  "question": "Why does borrowing the ruler not give a person human capital?",
  "answer": "The ruler is equipment. Human capital is the person’s knowledge and skill, which can grow through learning and practice."
}, "Ari starts at the edge rather than zero, practices aligning the object, and then independently measures a new item from zero.", "Fictional worked example. The start mark and later correct reading make the change visible.", code => undefined),
};
