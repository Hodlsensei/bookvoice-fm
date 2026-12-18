"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var SUPPORT="support@bookvoicefm.com";
var GENRES=["Finance","Memoir","Biography","Travel","Science Fiction","Mystery / Crime / Suspense"];
var LIBRARY_CATEGORIES=GENRES.concat(["Romance","Fantasy","Horror","History","Self-development","Business and entrepreneurship","Poetry and literary fiction","Food, culture and lifestyle"]);
var COLORS=["#2f5d61","#a94e28","#162a44","#66754f","#5b3a6e","#8f5a08","#31556e","#74352e"];
var HOSTS=[
 {name:"Genevieve Wales",initials:"GW",role:"Author Spotlight host",bio:"Genevieve leads the flagship long-form interviews — the unhurried conversations that let a book unfold at its own pace, from first idea to final chapter.",color:"linear-gradient(140deg,#9fc0bb,#2f5d61)"},
 {name:"Samuel Mercy",initials:"SM",role:"Live readings & genre hours",bio:"Samuel hosts live readings and the genre hours, following a passage wherever it leads and keeping the discussion honest, warm and specific.",color:"linear-gradient(140deg,#e8a07a,#a94e28)",photo:"assets/images/samuel-mercy-portrait.png",photoAlt:"Samuel Mercy smiling in a black suit and earbuds against a dark studio background"},
 {name:"Joy Rachel",initials:"JR",role:"Morning shelf & reading lists",bio:"Joy opens the broadcast day with first pages, reading lists and a reader's-eye view of every new title that reaches the studio.",color:"linear-gradient(140deg,#c3cfae,#66754f)",photo:"assets/images/joy-rachel-portrait.jpg",photoAlt:"Joy Rachel in a green blazer with a diamond necklace and earrings against a light background",photoW:960,photoH:1280,photoPos:"50% 26%"}
];
/* Placeholder author slots — replaced with confirmed BookVoice FM guests before launch.
   They exist so every directory card, detail page and replay route demonstrably works. */
var AUTHORS=[
 {id:"memoir-slot",genre:"Memoir",slot:"Memoir author slot",title:"Memoir title to be announced",host:"Genevieve Wales",color:0,blurb:"A life told in the author's own voice: what was lived, what was left out, and why this was the moment to write it down."},
 {id:"finance-slot",genre:"Finance",slot:"Finance author slot",title:"Finance title to be announced",host:"Samuel Mercy",color:1,blurb:"Money without the fog — a practical conversation about the decisions behind the book and the readers it was written for."},
 {id:"biography-slot",genre:"Biography",slot:"Biography author slot",title:"Biography title to be announced",host:"Genevieve Wales",color:2,blurb:"Reconstructing another person's life from letters, records and memory, and deciding what a biographer owes the truth."},
 {id:"travel-slot",genre:"Travel",slot:"Travel author slot",title:"Travel title to be announced",host:"Joy Rachel",color:3,blurb:"Journeys that changed the traveller. Routes, wrong turns, and the places that refused to stay in the notebook."},
 {id:"science-fiction-slot",genre:"Science Fiction",slot:"Science fiction author slot",title:"Science fiction title to be announced",host:"Samuel Mercy",color:4,blurb:"AI, climate, distant worlds and near futures — building a believable tomorrow and populating it with people we recognise."},
 {id:"mystery-slot",genre:"Mystery / Crime / Suspense",slot:"Mystery author slot",title:"Mystery title to be announced",host:"Genevieve Wales",color:5,blurb:"Clues, red herrings and the contract with the reader: how a suspense novel earns its final page."},
 {id:"memoir-slot-two",genre:"Memoir",slot:"Second memoir slot",title:"Memoir title to be announced",host:"Joy Rachel",color:6,blurb:"Family, work, faith, recovery, reinvention — the memoir shelf is where BookVoice FM listeners linger longest."},
 {id:"science-fiction-slot-two",genre:"Science Fiction",slot:"Second science fiction slot",title:"Science fiction title to be announced",host:"Joy Rachel",color:7,blurb:"Time travel, space opera and post-apocalyptic fiction, discussed with the person who built the world."}
];
/* Library books supplied by Michael, each verified against its Amazon listing
   (title + author). Cards show cover, title and author only and link straight
   to the Amazon product page. A book listed in several categories appears in each. */
var LIBRARY_BOOKS=[
 {"title": "How to Be Financially F.R.E.E!", "author": "Paul Craan", "cats": ["Finance"], "cover": "assets/images/book-1.jpg", "url": "https://www.amazon.com/dp/B0DX1SCKXP"},
 {"title": "Where's the Key to the Safe?", "author": "Cameron Zabko", "cats": ["Finance"], "cover": "assets/images/book-2.jpg", "url": "https://www.amazon.com/dp/B0DZBWQYYS"},
 {"title": "The Childfree Guide to Life and Money", "author": "Jay Zigmont", "cats": ["Finance"], "cover": "assets/images/book-3.jpg", "url": "https://www.amazon.com/Childfree-Guide-Life-Money-Management/dp/1728297346"},
 {"title": "9 Habits of Happy Retirees", "author": "Sarah Barry", "cats": ["Finance"], "cover": "assets/images/book-4.jpg", "url": "https://www.amazon.com/dp/1964380022"},
 {"title": "The Meaningful Money Retirement Guide", "author": "Pete Matthew", "cats": ["Finance"], "cover": "assets/images/book-5.jpg", "url": "https://www.amazon.com/dp/1804090654"},
 {"title": "No New Things", "author": "Ashlee Piper", "cats": ["Finance"], "cover": "assets/images/book-6.jpg", "url": "https://www.amazon.com/dp/1250382165"},
 {"title": "Be Smart Pay Zero Taxes", "author": "Mark J. Quann", "cats": ["Finance"], "cover": "assets/images/book-7.jpg", "url": "https://www.amazon.com/dp/163006310X"},
 {"title": "The Green Budget Guide", "author": "Nancy Birtwhistle", "cats": ["Finance"], "cover": "assets/images/book-8.jpg", "url": "https://www.amazon.co.uk/dp/1035026740"},
 {"title": "Charting and Technical Analysis", "author": "Fred McAllen", "cats": ["Finance"], "cover": "assets/images/book-9.jpg", "url": "https://www.amazon.com/dp/1456468693"},
 {"title": "Simple Money, Rich Life", "author": "Bob Lotich", "cats": ["Finance"], "cover": "assets/images/book-10.jpg", "url": "https://www.amazon.com/dp/0593193652"},
 {"title": "Lucky: A Kiwi Memoir", "author": "Scott Nelson", "cats": ["Memoir", "Travel"], "cover": "assets/images/book-11.jpg", "url": "https://www.amazon.com/dp/B0GX3214MD"},
 {"title": "Memories and Observations", "author": "Hugh Murphy", "cats": ["Memoir"], "cover": "assets/images/book-12.jpg", "url": "https://www.amazon.com/dp/1960175025"},
 {"title": "Reckless Traveler", "author": "Walter Rhein", "cats": ["Memoir", "Travel"], "cover": "assets/images/book-13.jpg", "url": "https://www.amazon.com/dp/0991465482"},
 {"title": "Mattie, Milo, and Me", "author": "Anne Abel", "cats": ["Memoir"], "cover": "assets/images/book-14.jpg", "url": "https://www.amazon.com/dp/1647426227"},
 {"title": "Glass Half Full", "author": "Sarah Jane Butfield", "cats": ["Memoir"], "cover": "assets/images/book-15.jpg", "url": "https://www.amazon.com/dp/1493773534"},
 {"title": "Journey to the West: A Long March from Eastern Dream to Western Reality", "author": "Biao Wang", "cats": ["Memoir"], "cover": "assets/images/book-16.jpg", "url": "https://www.amazon.com/dp/B08R7K4DQJ"},
 {"title": "Driving Over Lemons: An Optimist in Andalucia", "author": "Chris Stewart", "cats": ["Memoir", "Travel", "Food, culture and lifestyle"], "cover": "assets/images/book-17.jpg", "url": "https://www.amazon.co.uk/dp/B089YFF5VH/ref=cm_sw_r_ffobk_apan_dp_LIGHTSABER1BJK23CR7B"},
 {"title": "Depression: The Truth About What Happened to Me", "author": "Lynne D. Roe", "cats": ["Memoir"], "cover": "assets/images/book-18.jpg", "url": "https://www.amazon.com/dp/B0DL3R7HXG"},
 {"title": "A Flying Life: 66 Years in the Cockpit", "author": "John Delafield", "cats": ["Memoir", "History"], "cover": "assets/images/book-19.jpg", "url": "https://www.amazon.com/dp/1861519826"},
 {"title": "Unwifeable: A Memoir", "author": "Mandy Stadtmiller", "cats": ["Memoir"], "cover": "assets/images/book-20.jpg", "url": "https://www.amazon.com/dp/1501174045"},
 {"title": "Martial Culture and Historical Martial Arts in Europe and Asia", "author": "Hing Chao", "cats": ["Biography", "History"], "cover": "assets/images/book-21.jpg", "url": "https://www.amazon.com/dp/9811920362"},
 {"title": "A Woman in the Polar Night", "author": "Christiane Ritter", "cats": ["Biography", "History"], "cover": "assets/images/book-22.jpg", "url": "https://www.amazon.com/dp/1805330896"},
 {"title": "My Further Disillusionment in Russia", "author": "Emma Goldman", "cats": ["Biography", "History"], "cover": "assets/images/book-23.jpg", "url": "https://www.amazon.com/dp/101580280X"},
 {"title": "My Favourite Books", "author": "Vernon Coleman", "cats": ["Biography"], "cover": "assets/images/book-24.jpg", "url": "https://www.amazon.com/dp/B0C6V4VLJZ"},
 {"title": "Fragile Minds: An Advocate's Story", "author": "Diane Chambers", "cats": ["Biography"], "cover": "assets/images/book-25.jpg", "url": "https://www.amazon.com/dp/0976096781"},
 {"title": "Rap and Redemption on Death Row", "author": "Alim Braxton", "cats": ["Biography"], "cover": "assets/images/book-26.jpg", "url": "https://www.amazon.com/dp/1469678713"},
 {"title": "Two Seconds of Eternity", "author": "Alyssa Skyes", "cats": ["Biography"], "cover": "assets/images/book-27.jpg", "url": "https://www.amazon.com/dp/B0FBKXKDRW"},
 {"title": "The Unsainted Mother", "author": "Hannah Clickenger", "cats": ["Biography", "Romance"], "cover": "assets/images/book-28.jpg", "url": "https://www.amazon.com/dp/B0GK2KQTX9"},
 {"title": "A Leopard on My Roof: My World War II Childhood", "author": "Colin A. Browning", "cats": ["Biography"], "cover": "assets/images/book-29.jpg", "url": "https://www.amazon.com/dp/B0GMXGR6PL"},
 {"title": "The Mill Still Stands", "author": "Paul McDowell", "cats": ["Biography", "History"], "cover": "assets/images/book-cover-mill.jpg", "url": "https://www.amazon.com/dp/B0CXH6DLN9"},
 {"title": "Green Tea and Gunsmoke: Travelling in Sri Lanka", "author": "Mark Dudley", "cats": ["Travel", "Food, culture and lifestyle"], "cover": "assets/images/book-33.jpg", "url": "https://www.amazon.com/dp/B0G2HVFWRT"},
 {"title": "Off the Grid: The Traveler", "author": "Charles Ernest Watson", "cats": ["Travel"], "cover": "assets/images/book-34.jpg", "url": "https://www.amazon.com/dp/B0F7GXGQXS"},
 {"title": "Narrowboat Nomad", "author": "Harry Holland", "cats": ["Travel", "Food, culture and lifestyle"], "cover": "assets/images/book-35.jpg", "url": "https://www.amazon.com/dp/B0CDQFJSKF"},
 {"title": "21 Days in the Southwest", "author": "Kaitlin Le", "cats": ["Travel"], "cover": "assets/images/book-36.jpg", "url": "https://www.amazon.com/dp/B0GXLD1W3C"},
 {"title": "The Slow Road North", "author": "Rosie Schaap", "cats": ["Travel"], "cover": "assets/images/book-37.jpg", "url": "https://www.amazon.com/dp/0358097452"},
 {"title": "The Travel Book: A Journey Through Every Country in the World", "author": "Lonely Planet", "cats": ["Travel"], "cover": "assets/images/book-39.jpg", "url": "https://www.amazon.com/dp/1837583099"},
 {"title": "Walk With Me New York: Holiday", "author": "Susan Kaufman", "cats": ["Travel"], "cover": "assets/images/book-40.jpg", "url": "https://www.amazon.com/dp/1419787187"},
 {"title": "Finding Ms. Wrong", "author": "Susan Warner", "cats": ["Romance"], "cover": "assets/images/book-61.jpg", "url": "https://www.amazon.com/dp/1953834493"},
 {"title": "The Red Siren of the Wood", "author": "Dixie Painter", "cats": ["Romance"], "cover": "assets/images/book-62.jpg", "url": "https://www.amazon.com/dp/1093343923"},
 {"title": "Love Isn't Born. It's Built.", "author": "The Hidden Voice", "cats": ["Romance", "Poetry and literary fiction"], "cover": "assets/images/book-63.jpg", "url": "https://www.amazon.co.uk/dp/B0GYGGS2RV"},
 {"title": "From a Woman's Perspective", "author": "Betty Concina", "cats": ["Romance", "Food, culture and lifestyle"], "cover": "assets/images/book-65.jpg", "url": "https://www.amazon.com/dp/1764747003"},
 {"title": "The Wings of Ashtaroth", "author": "Steve Hugh Westenra", "cats": ["Fantasy"], "cover": "assets/images/book-66.jpg", "url": "https://www.amazon.com/dp/B0C9FWSH91"},
 {"title": "Fallen Knight", "author": "Ceril N. Domace", "cats": ["Fantasy"], "cover": "assets/images/book-67.jpg", "url": "https://www.amazon.com/dp/0578968851"},
 {"title": "The Curse of Dragon Tail Island", "author": "Jonathan Nevair", "cats": ["Fantasy", "Horror"], "cover": "assets/images/book-68.jpg", "url": "https://www.amazon.com/dp/B0GFZ18FJ7"},
 {"title": "Defined by Damnation", "author": "A. J. Anderson", "cats": ["Fantasy"], "cover": "assets/images/book-69.jpg", "url": "https://www.amazon.com/dp/1764409418"},
 {"title": "Fimbulvinter's Fires", "author": "A. M. Weald", "cats": ["Fantasy"], "cover": "assets/images/book-70.jpg", "url": "https://www.amazon.com/dp/2959488156"},
 {"title": "The Gershwin Cutter", "author": "Paul Damien", "cats": ["Horror", "Mystery / Crime / Suspense"], "cover": "assets/images/book-71.jpg", "url": "https://www.amazon.com/dp/1972090194"},
 {"title": "The Hidden Diamond", "author": "Crystal M. M. Huntley", "cats": ["Horror", "Mystery / Crime / Suspense"], "cover": "assets/images/book-72.jpg", "url": "https://www.amazon.com/dp/1665573767"},
 {"title": "Song of the Wolf", "author": "T. C. Smith", "cats": ["Horror"], "cover": "assets/images/book-73.jpg", "url": "https://www.amazon.com/dp/0645823805"},
 {"title": "Touched: BLACK Edition", "author": "Sage T. Greene", "cats": ["Horror"], "cover": "assets/images/book-74.jpg", "url": "https://www.amazon.com/dp/B0FXBKRDW8"},
 {"title": "Forget the Fairy Tale and Find Your Happiness", "author": "Deb Miller", "cats": ["Self-development"], "cover": "assets/images/book-81.jpg", "url": "https://www.amazon.com/dp/1647429226"},
 {"title": "From Pain to Purpose: Embracing the Journey", "author": "Vaishali Roy", "cats": ["Self-development"], "cover": "assets/images/book-82.jpg", "url": "https://www.amazon.com/dp/9367830629"},
 {"title": "Finding Your Diamonds", "author": "Liz Svatek", "cats": ["Self-development"], "cover": "assets/images/book-83.jpg", "url": "https://www.amazon.com/dp/B0F9VR6ZRH"},
 {"title": "Born This Way", "author": "Bladimil Castillo", "cats": ["Self-development"], "cover": "assets/images/book-84.jpg", "url": "https://www.amazon.com/dp/B0HRSNTC1N"},
 {"title": "Do Not Keep Silent", "author": "Anthony Addis", "cats": ["Self-development"], "cover": "assets/images/book-85.jpg", "url": "https://www.amazon.co.uk/dp/B0DF6BYPL9"},
 {"title": "Being Great at Your Job Means Nothing", "author": "D. T. Crawford", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-86.jpg", "url": "https://www.amazon.com/dp/B0GHY15G6H"},
 {"title": "Pursuit of the Impossible Dream", "author": "Dee Brown", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-87.jpg", "url": "https://www.amazon.com/dp/B0GS4B8LCR"},
 {"title": "Who Holds the Leader?", "author": "Tamara O'Neil", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-88.jpg", "url": "https://www.amazon.com/dp/B0GYDQ64RJ"},
 {"title": "Small Giants: The Hackney Factory and the Men Who Shrank the World", "author": "Artur Zen", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-89.jpg", "url": "https://www.amazon.com/dp/B0GPB1WVL8"},
 {"title": "The Black Girl's Guide to Financial Freedom", "author": "Paris Woods", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-90.jpg", "url": "https://www.amazon.com/dp/1737606607"},
 {"title": "Postcolonial Love Poem", "author": "Natalie Diaz", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-91.jpg", "url": "https://www.amazon.com/Postcolonial-Love-Poem-Natalie-Diaz/dp/1644450143"},
 {"title": "Citizen: An American Lyric", "author": "Claudia Rankine", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-92.jpg", "url": "https://www.amazon.com/dp/1555976905/ref=pfb_NUL_1_2_1431163940294El"},
 {"title": "Always With You: My Psychosis", "author": "Shaina Sarich", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-93.jpg", "url": "https://www.amazon.com/dp/B0HNGTFYT8"},
 {"title": "The Carrying", "author": "Ada Limón", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-94.jpg", "url": "https://www.amazon.com/Carrying-Ada-Lim%C3%B3n/dp/147215455X"},
 {"title": "Bodega Cats of New York", "author": "Dan Rimada", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-96.jpg", "url": "https://www.amazon.com/dp/B0GKM9KNSP"},
 {"title": "The Nameless Dead", "author": "Leta Serafim", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-mystery-3.jpg", "url": "https://www.amazon.com/Nameless-Inspector-Patronas-Island-mystery-ebook/dp/B0DF51DJ22/"},
 {"title": "Pursuit of Angels", "author": "Anthony Hulse", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-mystery-5.jpg", "url": "https://www.amazon.co.uk/dp/B0B2S971C4"},
 {"title": "Fatal Breach", "author": "Linda Rawlins", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-mystery-10.jpg", "url": "http://www.amazon.com/Fatal-Breach-Meadow-Mysteries-ebook/dp/B00BGJ3696/ref=tmm_kin_title_0"},
 {"title": "The Washashore", "author": "Christopher Mirabile", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-mystery-12.jpg", "url": "https://www.amazon.com/dp/B0GPD1BT38"},
 {"title": "Beach Combers PI: A Surfside Noir Mystery", "author": "Bryan Higby", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-mystery-13.jpg", "url": "https://www.amazon.com/dp/B08DM43CNV/ref=tsm_1_fb_lk"},
 {"title": "When to the Sessions of Sweet Silent Thought...", "author": "Richard Sinay", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-poetry-1.jpg", "url": "https://www.amazon.com/When-Sessions-Sweet-Silent-Thought/dp/1965216188"},
 {"title": "Drafts, Fragments, and Poems: The Complete Poetry", "author": "Joan Murray", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-switch-t1.jpg", "url": "https://www.amazon.com/Drafts-Fragments-Poems-Complete-Poetry/dp/1681371820"},
 {"title": "Mary's Revenge", "author": "L. R. Johnson", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-0.jpg", "url": "https://www.amazon.com/dp/B0GX2ZWYXZ"},
 {"title": "Fastest in the West", "author": "Anfaney Gladwin", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-cover-fastest.jpg", "url": "https://www.amazon.com/dp/1790668506"},
 {"title": "The Liquidator", "author": "Iain Parke", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-2.jpg", "url": "https://www.amazon.com/dp/0956161553"},
 {"title": "Nurtured Evil", "author": "Anthony Hulse", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-3.jpg", "url": "https://www.amazon.com/dp/1326493779"},
 {"title": "The Club", "author": "Anthony Hulse", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-4.jpg", "url": "https://www.amazon.com/dp/1291972986"},
 {"title": "Portrait of Guilt", "author": "Anthony Hulse", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-5.jpg", "url": "https://www.amazon.com/dp/1291919406"},
 {"title": "King of the Mekong", "author": "Damian Magnay", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-6.jpg", "url": "https://www.amazon.com/dp/1910104469"},
 {"title": "Dark River Magic", "author": "Heidi McIntyre", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-7.jpg", "url": "https://www.amazon.com/dp/B0HCR85V9Y"},
 {"title": "The Eternal Chain", "author": "Anthony Hulse", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-8.jpg", "url": "https://www.amazon.com/dp/1470962519"},
 {"title": "After Pearl", "author": "Stephen G. Eoannou", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-9.jpg", "url": "https://www.amazon.com/dp/195163148X"},
 {"title": "Riddle of the Jeweled Cipher", "author": "L. J. Aldon", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-10.jpg", "url": "https://www.amazon.com/dp/1958861553"},
 {"title": "Railroad Ties: The Marmion Grove Murders", "author": "M. S. Spencer", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-11.jpg", "url": "https://www.amazon.com/dp/1509261281"},
 {"title": "Airplanes, Atlanta & an Assassin", "author": "Mary Seifert", "cats": ["Mystery / Crime / Suspense"], "cover": "assets/images/book-new-12.jpg", "url": "https://www.amazon.com/dp/1649142242"},
 {"title": "A Complete Work in Progress", "author": "Nia Mahmud", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-new-13.jpg", "url": "https://www.amazon.com/dp/0578306549"},
 {"title": "Love Lost and Found", "author": "E. M. McConnell", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-new-14.jpg", "url": "https://www.amazon.com/dp/B0BD2NMHB8"},
 {"title": "Familiar Pathways: A Collection of Prose and Poetry", "author": "Joanna Soriano Villamor", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-cover-familiar.jpg", "url": "https://www.amazon.com/dp/6218315894"},
 {"title": "The Blue Gabled House: A Collection of Poetry and Prose", "author": "Lydia Redwine", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-new-16.jpg", "url": "https://www.amazon.com/dp/1709168935"},
 {"title": "Non-Prophet", "author": "Qurat Dar", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-new-17.jpg", "url": "https://www.amazon.com/dp/1773104470"},
 {"title": "The Culling of the Fold", "author": "Jessika Bat", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-new-18.jpg", "url": "https://www.amazon.com/dp/1300614102"},
 {"title": "Filing Order", "author": "John Delaney", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-new-19.jpg", "url": "https://www.amazon.com/dp/B0F365B26P"},
 {"title": "Meniscus: Notes for the Painfully Alone", "author": "Ayon Shahed", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-new-20.jpg", "url": "https://www.amazon.com/dp/1038359120"},
 {"title": "Blushing Muse: Poems", "author": "Stella Donato", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-cover-blushing.jpg", "url": "https://www.amazon.com/dp/B0BCYD6J6C"},
 {"title": "Bittersweetness: Poems", "author": "Stella Donato", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-cover-bitter.jpg", "url": "https://www.amazon.com/dp/B0BCX2FLVJ"},
 {"title": "Symphony of Secrets: A Poetry Collection", "author": "Shalaka Sawant", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-new-23.jpg", "url": "https://www.amazon.com/dp/B0BNWH61CJ"},
 {"title": "while the rest of the world dances: poems", "author": "Bryony Rosehurst", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-cover-dances.jpg", "url": "https://www.amazon.com/dp/B0BKLT51HN"},
 {"title": "Untouched: A Poetry Collection", "author": "Ana Dee", "cats": ["Poetry and literary fiction"], "cover": "assets/images/book-new-25.jpg", "url": "https://www.amazon.com/dp/1738054608"},
 {"title": "The Roth Revolution: Pay Taxes Once and Never Again", "author": "James Lange", "cats": ["Finance"], "cover": "assets/images/book-new-26.jpg", "url": "https://www.amazon.com/dp/1600378579"},
 {"title": "Deep Value Investing: Finding bargain shares with big potential", "author": "Jeroen Bos", "cats": ["Finance"], "cover": "assets/images/book-new-27.jpg", "url": "https://www.amazon.com/dp/085719299X"},
 {"title": "Simple but Not Easy: An Autobiographical and Biased Book About Investing", "author": "Richard Oldfield", "cats": ["Finance"], "cover": "assets/images/book-new-28.jpg", "url": "https://www.amazon.com/dp/B006GD3BXS"},
 {"title": "The Laws of Wealth: Psychology and the secret to investing success", "author": "Daniel Crosby", "cats": ["Finance"], "cover": "assets/images/book-new-29.jpg", "url": "https://www.amazon.com/dp/0857197835"},
 {"title": "The Naked Trader's Guide to Spread Betting: How to Make Money from Shares in Up or Down Markets", "author": "Robbie Burns", "cats": ["Finance"], "cover": "assets/images/book-cover-naked.jpg", "url": "https://www.amazon.com/dp/B00403NISE"},
 {"title": "How to Own the World: A Plain English Guide to Thinking Globally and Investing Wisely", "author": "Andrew Craig", "cats": ["Finance"], "cover": "assets/images/book-new-31.jpg", "url": "https://www.amazon.com/dp/1517254469"},
 {"title": "The Art of Execution: How the world's best investors get it wrong and still make millions", "author": "Lee Freeman-Shor", "cats": ["Finance"], "cover": "assets/images/book-new-32.jpg", "url": "https://www.amazon.com/dp/085719495X"},
 {"title": "How Much Is Enough? Making Financial Decisions That Create Wealth and Well-being", "author": "Arun Abey", "cats": ["Finance"], "cover": "assets/images/book-new-33.jpg", "url": "https://www.amazon.com/dp/1929774834"},
 {"title": "The Basics of Bitcoins and Blockchains: An Introduction to Cryptocurrencies and the Technology that Powers Them", "author": "Antony Lewis", "cats": ["Finance"], "cover": "assets/images/book-new-34.jpg", "url": "https://www.amazon.com/dp/1633538001"},
 {"title": "Financial Freedom with Real Estate Investing: The Blueprint To Quitting Your Job With Real Estate - Even Without Experience Or Cash", "author": "Michael Blank", "cats": ["Finance"], "cover": "assets/images/book-new-35.jpg", "url": "https://www.amazon.com/dp/1986532364"},
 {"title": "The Veil Between Two Worlds: A Memoir of Silence, Loss, and Finding Home", "author": "Christina Vo", "cats": ["Memoir"], "cover": "assets/images/book-new-36.jpg", "url": "https://www.amazon.com/dp/164742397X"},
 {"title": "Roll Back the World: A Sister's Memoir", "author": "Deborah Kasdan", "cats": ["Memoir"], "cover": "assets/images/book-new-37.jpg", "url": "https://www.amazon.com/dp/1647425719"},
 {"title": "All The Wild Children: A noir memoir", "author": "Josh Stallings", "cats": ["Memoir"], "cover": "assets/images/book-new-38.jpg", "url": "https://www.amazon.com/dp/1482601915"},
 {"title": "Expecting Sunshine: A Journey of Grief, Healing, and Pregnancy After Loss", "author": "Alexis Marie Chute", "cats": ["Memoir"], "cover": "assets/images/book-new-39.jpg", "url": "https://www.amazon.com/dp/1631527002"},
 {"title": "The Barefoot Bingo Caller: A Memoir", "author": "Antanas Šileika", "cats": ["Memoir"], "cover": "assets/images/book-new-40.jpg", "url": "https://www.amazon.com/dp/1770413421"},
 {"title": "Fault Lines: A Memoir", "author": "Meena Alexander", "cats": ["Memoir"], "cover": "assets/images/book-new-41.jpg", "url": "https://www.amazon.com/dp/1558614540"},
 {"title": "Saturday's Child: A Daughter's Memoir", "author": "Deborah Burns", "cats": ["Memoir"], "cover": "assets/images/book-new-42.jpg", "url": "https://www.amazon.com/dp/1631525476"},
 {"title": "Among the White Moon Faces: An Asian-American Memoir of Homelands", "author": "Shirley Geok-Lin Lim", "cats": ["Memoir"], "cover": "assets/images/book-new-43.jpg", "url": "https://www.amazon.com/dp/1558611797"},
 {"title": "Gone: A Memoir of Love, Body, and Taking Back My Life", "author": "Linda K. Olson", "cats": ["Memoir"], "cover": "assets/images/book-new-44.jpg", "url": "https://www.amazon.com/dp/1631527894"},
 {"title": "Vertigo: A Memoir", "author": "Louise DeSalvo", "cats": ["Memoir"], "cover": "assets/images/book-new-45.jpg", "url": "https://www.amazon.com/dp/1558613951"},
 {"title": "Song of My Life: A Biography of Margaret Walker", "author": "Carolyn J. Brown", "cats": ["Biography"], "cover": "assets/images/book-new-46.jpg", "url": "https://www.amazon.com/dp/1628461470"},
 {"title": "Pemberton: A Biography", "author": "Michael B. Ballard", "cats": ["Biography"], "cover": "assets/images/book-new-47.jpg", "url": "https://www.amazon.com/dp/0878055118"},
 {"title": "Native American in the Land of the Shogun: Ranald MacDonald and the Opening of Japan", "author": "Frederik L. Schodt", "cats": ["Biography"], "cover": "assets/images/book-new-48.jpg", "url": "https://www.amazon.com/dp/1880656779"},
 {"title": "Celine: A Biography", "author": "Frédéric Vitoux", "cats": ["Biography"], "cover": "assets/images/book-new-49.jpg", "url": "https://www.amazon.com/dp/1569248885"},
 {"title": "Persona: A Biography of Yukio Mishima", "author": "Naoki Inose", "cats": ["Biography"], "cover": "assets/images/book-new-50.jpg", "url": "https://www.amazon.com/dp/1611720087"},
 {"title": "Solitude & Company: The Life of Gabriel García Márquez Told with Help from His Friends, Family, Fans, Arguers, Fellow Pranksters, Drunks, and a Few Respectable Souls", "author": "Silvana Paternostro", "cats": ["Biography"], "cover": "assets/images/book-new-51.jpg", "url": "https://www.amazon.com/dp/1609808967"},
 {"title": "Edgar Allan Poe: A Critical Biography", "author": "Arthur Hobson Quinn", "cats": ["Biography"], "cover": "assets/images/book-new-52.jpg", "url": "https://www.amazon.com/dp/0801857309"},
 {"title": "Louisa May Alcott: A Biography", "author": "Madeleine B. Stern", "cats": ["Biography"], "cover": "assets/images/book-new-53.jpg", "url": "https://www.amazon.com/dp/1555534171"},
 {"title": "Arsene Wenger: The Biography", "author": "Xavier Rivoire", "cats": ["Biography"], "cover": "assets/images/book-new-54.jpg", "url": "https://www.amazon.com/dp/1845132769"},
 {"title": "Søren Kierkegaard: A Biography", "author": "Joakim Garff", "cats": ["Biography"], "cover": "assets/images/book-new-55.jpg", "url": "https://www.amazon.com/dp/069109165X"},
 {"title": "Chasing Hornbills: Up to My Neck in Africa", "author": "Simon Fenton", "cats": ["Travel"], "cover": "assets/images/book-new-56.jpg", "url": "https://www.amazon.com/dp/1785630296"},
 {"title": "Northern Lights: A Practical Travel Guide", "author": "Polly Evans", "cats": ["Travel"], "cover": "assets/images/book-new-57.jpg", "url": "https://www.amazon.com/dp/1841623377"},
 {"title": "Viva Mexico: A Traveller's Account of Life in Mexico", "author": "Charles Macomb Flandrau", "cats": ["Travel"], "cover": "assets/images/book-new-58.jpg", "url": "https://www.amazon.com/dp/1906011133"},
 {"title": "Connemara Mollie: An Irish Journey On Horseback", "author": "Hilary Bradt", "cats": ["Travel"], "cover": "assets/images/book-new-59.jpg", "url": "https://www.amazon.com/dp/1841623865"},
 {"title": "The Light Garden of the Angel King: Travels in Afghanistan with Bruce Chatwin", "author": "Peter Levi", "cats": ["Travel"], "cover": "assets/images/book-new-60.jpg", "url": "https://www.amazon.com/dp/1873429355"},
 {"title": "Libyan Sands: Travel in a Dead World", "author": "Ralph Alger Bagnold", "cats": ["Travel"], "cover": "assets/images/book-new-61.jpg", "url": "https://www.amazon.com/dp/1906011338"},
 {"title": "Travels with Myself and Another", "author": "Martha Gellhorn", "cats": ["Travel"], "cover": "assets/images/book-new-62.jpg", "url": "https://www.amazon.com/dp/0907871771"},
 {"title": "Moods of Future Joys: Round the World", "author": "Alastair Humphreys", "cats": ["Travel"], "cover": "assets/images/book-new-63.jpg", "url": "https://www.amazon.com/dp/1903070856"},
 {"title": "Transylvania and Beyond: A Travel Memoir", "author": "Dervla Murphy", "cats": ["Travel"], "cover": "assets/images/book-new-64.jpg", "url": "https://www.amazon.com/dp/0879514728"},
 {"title": "A Reed Shaken by the Wind: Travels among the Marsh Arabs of Iraq", "author": "Gavin Maxwell", "cats": ["Travel"], "cover": "assets/images/book-new-65.jpg", "url": "https://www.amazon.com/dp/0907871933"},
 {"title": "Touching Ed", "author": "Allyson R. Abbott", "cats": ["Romance"], "cover": "assets/images/book-new-66.jpg", "url": "https://www.amazon.com/dp/1507757077"},
 {"title": "Out of Left Field: A Heartwarming Contemporary Romance", "author": "Audrey Lancho", "cats": ["Romance"], "cover": "assets/images/book-new-67.jpg", "url": "https://www.amazon.com/dp/B0HFC3WKQF"},
 {"title": "The Silver Hairclip: A Time Travel Historical Romance", "author": "Shirley Bear", "cats": ["Romance"], "cover": "assets/images/book-new-68.jpg", "url": "https://www.amazon.com/dp/B0FG3BC8WV"},
 {"title": "Desiring the Highland Laird: Scottish Fantasy Historical Romance", "author": "Michelle Miles", "cats": ["Romance"], "cover": "assets/images/book-new-69.jpg", "url": "https://www.amazon.com/dp/B0FKHTMX7M"},
 {"title": "My Aunt, The Vampire: A Lesbian Young Adult Romance Novel", "author": "Autumn Wolff", "cats": ["Romance"], "cover": "assets/images/book-new-70.jpg", "url": "https://www.amazon.com/dp/B0CQTY7ZHR"},
 {"title": "Shattered Obsession: A Dark Romance Novel", "author": "Auden Allred Barrett", "cats": ["Romance"], "cover": "assets/images/book-new-71.jpg", "url": "https://www.amazon.com/dp/B0FR3HQ6BQ"},
 {"title": "THE SECRETS OF BORTEEN BAY", "author": "Morton S. Gray", "cats": ["Romance"], "cover": "assets/images/book-cover-borteen.jpg", "url": "https://www.amazon.com/dp/B0FQCNJDTD"},
 {"title": "Noire", "author": "Emmanuelle de Maupassant", "cats": ["Romance"], "cover": "assets/images/book-cover-noire.jpg", "url": "https://www.amazon.com/dp/B077K9473J"},
 {"title": "A Summer of Secrets", "author": "Michelle Wallace", "cats": ["Romance"], "cover": "assets/images/book-new-74.jpg", "url": "https://www.amazon.com/dp/B0DJJMXMDR"},
 {"title": "A Scarred Duke's Reluctant Bride: A Historical Regency Romance Novel", "author": "Abigail Agar", "cats": ["Romance"], "cover": "assets/images/book-new-75.jpg", "url": "https://www.amazon.com/dp/B0FBKDSGST"},
 {"title": "Tease Me: A Contemporary Romance Collection", "author": "J.A. Culican", "cats": ["Romance"], "cover": "assets/images/book-new-76.jpg", "url": "https://www.amazon.com/dp/B0B34ZYPLN"},
 {"title": "A Duke's Scandalous Obsession: A Historical Regency Romance Novel", "author": "Lucy Langton", "cats": ["Romance"], "cover": "assets/images/book-new-77.jpg", "url": "https://www.amazon.com/dp/B0D3HLRCH4"},
 {"title": "Trail Blazer: A Lesbian Romance Novel", "author": "Nicolette Dane", "cats": ["Romance"], "cover": "assets/images/book-new-78.jpg", "url": "https://www.amazon.com/dp/B07VD9WG1V"},
 {"title": "A Cornish Summer at Pear Tree Farm", "author": "Angela Britnell", "cats": ["Romance"], "cover": "assets/images/book-new-79.jpg", "url": "https://www.amazon.com/dp/1781896119"},
 {"title": "Moving In: A Slice of Life Contemporary Romance", "author": "Dirk Knight", "cats": ["Romance"], "cover": "assets/images/book-cover-moving.jpg", "url": "https://www.amazon.com/dp/B0FFGFTM4W"},
 {"title": "Awakenings", "author": "P.R. Garcia", "cats": ["Fantasy"], "cover": "assets/images/book-new-81.jpg", "url": "https://www.amazon.com/dp/1530368049"},
 {"title": "Under A Blood Moon", "author": "Michael Andrews", "cats": ["Fantasy"], "cover": "assets/images/book-new-82.jpg", "url": "https://www.amazon.com/dp/1494399733"},
 {"title": "Mia Evers and the Demon's Curse: A Coming of Age Fantasy Novel", "author": "Angela Guajardo", "cats": ["Fantasy"], "cover": "assets/images/book-new-83.jpg", "url": "https://www.amazon.com/dp/1961815001"},
 {"title": "Soulbound 2: A Progression Fantasy Adventure", "author": "Cassius Lange", "cats": ["Fantasy"], "cover": "assets/images/book-new-84.jpg", "url": "https://www.amazon.com/dp/B0CM5233MR"},
 {"title": "Shadowborn Sorceress: A New Adult Urban Fantasy Novel", "author": "Mandi Oyster", "cats": ["Fantasy"], "cover": "assets/images/book-new-85.jpg", "url": "https://www.amazon.com/dp/B0D3CTV69Q"},
 {"title": "Riders on the Storm: An Urban Fantasy Action Adventure Novel", "author": "Rob Blackwell", "cats": ["Fantasy"], "cover": "assets/images/book-new-86.jpg", "url": "https://www.amazon.com/dp/B07RXGZNJB"},
 {"title": "The Wind Walker: Epic Fantasy Adventure", "author": "Simon Shugar", "cats": ["Fantasy"], "cover": "assets/images/book-new-87.jpg", "url": "https://www.amazon.com/dp/B09ZS1B17V"},
 {"title": "ZADA 5: Path of the One – An Epic Fantasy Adventure", "author": "R.D. Moreno", "cats": ["Fantasy"], "cover": "assets/images/book-new-88.jpg", "url": "https://www.amazon.com/dp/B0CY7RJFX7"},
 {"title": "Primeval Origins: Paths of Anguish", "author": "B.A. Vonsik", "cats": ["Fantasy"], "cover": "assets/images/book-new-89.jpg", "url": "https://www.amazon.com/dp/0578138611"},
 {"title": "Mistress of Legend", "author": "Nicole Evelina", "cats": ["Fantasy"], "cover": "assets/images/book-new-90.jpg", "url": "https://www.amazon.com/dp/0996763252"},
 {"title": "Black Mark: An Urban Fantasy Novel", "author": "Katherine Hazen", "cats": ["Fantasy"], "cover": "assets/images/book-new-91.jpg", "url": "https://www.amazon.com/dp/1071243241"},
 {"title": "Shrovetide: An Occult Dark Fantasy Novel", "author": "Samuel Brower", "cats": ["Fantasy"], "cover": "assets/images/book-new-92.jpg", "url": "https://www.amazon.com/dp/B00JQCLNOU"},
 {"title": "Dragon Fire", "author": "Mark Stanley", "cats": ["Fantasy"], "cover": "assets/images/book-new-93.jpg", "url": "https://www.amazon.com/dp/B0DTTF18G3"},
 {"title": "Shadow Wolf: A Pack Kiba Novel", "author": "Belle Harper", "cats": ["Fantasy"], "cover": "assets/images/book-new-94.jpg", "url": "https://www.amazon.com/dp/B09R2586RJ"},
 {"title": "Witch's Diary: A Paranormal Urban Fantasy Tale", "author": "Kate Baray", "cats": ["Fantasy"], "cover": "assets/images/book-new-95.jpg", "url": "https://www.amazon.com/dp/B00TFIUGKM"},
 {"title": "Hallway: A Horror Novel", "author": "Andy Futuro", "cats": ["Horror"], "cover": "assets/images/book-new-96.jpg", "url": "https://www.amazon.com/dp/B0FQQDJD2X"},
 {"title": "Hauntings: You're Not Sleeping Tonight: True Tales of Haunted House Mysteries", "author": "Joseph Exton", "cats": ["Horror"], "cover": "assets/images/book-cover-hauntings.jpg", "url": "https://www.amazon.com/dp/1544991878"},
 {"title": "Scrivenery Collywobbles: A riveting, dark story collection from the author of CRULUS", "author": "Llrâc Nôdbé", "cats": ["Horror"], "cover": "assets/images/book-new-98.jpg", "url": "https://www.amazon.com/dp/B0GN9K9QJ2"},
 {"title": "The Halloween to End the World: A Halloween Horror Novella", "author": "Matthew Doggett", "cats": ["Horror"], "cover": "assets/images/book-new-99.jpg", "url": "https://www.amazon.com/dp/B0HLWK5NKD"},
 {"title": "The Nightmare Quest of April May: An Arkham Horror Novel", "author": "Rosemary Jones", "cats": ["Horror"], "cover": "assets/images/book-new-100.jpg", "url": "https://www.amazon.com/dp/B0DV12KKRH"},
 {"title": "The Love Song of Nathan Crane", "author": "E. Reyes", "cats": ["Horror"], "cover": "assets/images/book-new-101.jpg", "url": "https://www.amazon.com/dp/B0DWWFPFGB"},
 {"title": "Devil's Pit: A Chilling Horror Novel", "author": "Miguel Estrada", "cats": ["Horror"], "cover": "assets/images/book-new-102.jpg", "url": "https://www.amazon.com/dp/B0FV98VY62"},
 {"title": "The Coven of Connecticut: A Horror Novel", "author": "Devin Cabrera", "cats": ["Horror"], "cover": "assets/images/book-cover-coven.jpg", "url": "https://www.amazon.com/dp/B0H3WBJHN6"},
 {"title": "A World of Horror", "author": "Eric J. Guignard", "cats": ["Horror"], "cover": "assets/images/book-new-104.jpg", "url": "https://www.amazon.com/dp/B07DP6NDHP"},
 {"title": "Haunted House Ghost", "author": "James J. Cudney", "cats": ["Horror"], "cover": "assets/images/book-new-105.jpg", "url": "https://www.amazon.com/dp/1690871415"},
 {"title": "The Discarnates: A Horror Novel", "author": "Duncan Ralston", "cats": ["Horror"], "cover": "assets/images/book-new-106.jpg", "url": "https://www.amazon.com/dp/B0HCWZ6XKZ"},
 {"title": "After the Pink Moon: A Short Satanic Panic Novel", "author": "E. Reyes", "cats": ["Horror"], "cover": "assets/images/book-new-107.jpg", "url": "https://www.amazon.com/dp/B0F398C8B2"},
 {"title": "Bloody Hell: An Anthology of UK Indie Horror", "author": "Sarah Jules", "cats": ["Horror"], "cover": "assets/images/book-new-108.jpg", "url": "https://www.amazon.com/dp/B0D7WDZNT5"},
 {"title": "BookMail: A Meta Horror Novel", "author": "Jason R. Davis", "cats": ["Horror"], "cover": "assets/images/book-new-109.jpg", "url": "https://www.amazon.com/dp/B0F282Z3YB"},
 {"title": "The Modern Prometheus: An Existential Body Horror Novel", "author": "Jayson Robert Ducharme", "cats": ["Horror"], "cover": "assets/images/book-new-110.jpg", "url": "https://www.amazon.com/dp/B09YR7DFT8"},
 {"title": "A Local History of Global Capital: Jute and Peasant Life in the Bengal Delta", "author": "Tariq Omar Ali", "cats": ["History"], "cover": "assets/images/book-cover-jute.jpg", "url": "https://www.amazon.com/dp/0691170231"},
 {"title": "A History of Women in the West, Vol 4. Emerging Feminism from Revolution to World War", "author": "Geneviève Fraisse", "cats": ["History"], "cover": "assets/images/book-new-112.jpg", "url": "https://www.amazon.com/dp/0674403665"},
 {"title": "Hine Sight: Black Women and the Re-Construction of American History", "author": "Darlene Clark Hine", "cats": ["History"], "cover": "assets/images/book-new-113.jpg", "url": "https://www.amazon.com/dp/0253211247"},
 {"title": "Early Modern Women's Writing: An Anthology 1560-1700", "author": "Paul Salzman", "cats": ["History"], "cover": "assets/images/book-new-114.jpg", "url": "https://www.amazon.com/dp/0192833464"},
 {"title": "The New Cambridge History of India, Volume 4, Part 2: Women in Modern India", "author": "Geraldine Forbes", "cats": ["History"], "cover": "assets/images/book-new-115.jpg", "url": "https://www.amazon.com/dp/0521653770"},
 {"title": "Schopenhauer: A Biography", "author": "David E. Cartwright", "cats": ["History"], "cover": "assets/images/book-new-116.jpg", "url": "https://www.amazon.com/dp/0521825989"},
 {"title": "Burdens of History: British Feminists, Indian Women, and Imperial Culture, 1865-1915", "author": "Antoinette Burton", "cats": ["History"], "cover": "assets/images/book-new-117.jpg", "url": "https://www.amazon.com/dp/0807844713"},
 {"title": "Am I That Name?: Feminism And The Category Of Women In History", "author": "Denise Riley", "cats": ["History"], "cover": "assets/images/book-new-118.jpg", "url": "https://www.amazon.com/dp/0816642699"},
 {"title": "Women, the State and Revolution: Soviet Family Policy and Social Life, 1917-1936", "author": "Wendy Z. Goldman", "cats": ["History"], "cover": "assets/images/book-new-119.jpg", "url": "https://www.amazon.com/dp/0521458161"},
 {"title": "A History of Their Own: Women in Europe from Prehistory to the Present Volume 1", "author": "Bonnie S. Anderson", "cats": ["History"], "cover": "assets/images/book-new-120.jpg", "url": "https://www.amazon.com/dp/0060914521"},
 {"title": "History of Germany 1780-1918: The Long Nineteenth Century", "author": "David Blackbourn", "cats": ["History"], "cover": "assets/images/book-new-121.jpg", "url": "https://www.amazon.com/dp/063123196X"},
 {"title": "The Portraitist", "author": "Susanne Dunlap", "cats": ["History"], "cover": "assets/images/book-new-122.jpg", "url": "https://www.amazon.com/dp/1647420970"},
 {"title": "George V's Children", "author": "John van der Kiste", "cats": ["History"], "cover": "assets/images/book-new-123.jpg", "url": "https://www.amazon.com/dp/0750934689"},
 {"title": "President James Buchanan: A Biography", "author": "Philip Shriver Klein", "cats": ["History"], "cover": "assets/images/book-new-124.jpg", "url": "https://www.amazon.com/dp/0945707118"},
 {"title": "Anything Goes: A Biography of the Roaring Twenties", "author": "Lucy Moore", "cats": ["History"], "cover": "assets/images/book-new-125.jpg", "url": "https://www.amazon.com/dp/1843547775"},
 {"title": "100% SUCCESS MINDSET", "author": "Samuel C. A.", "cats": ["Self-development"], "cover": "assets/images/book-new-126.jpg", "url": "https://www.amazon.com/dp/B0BZDXNNT5"},
 {"title": "Self-Help for the Helpless: A Beginner’s Guide to Personal Development, Understanding Self-care, and Becoming Your Authentic Self", "author": "Shelley Wilson", "cats": ["Self-development"], "cover": "assets/images/book-new-127.jpg", "url": "https://www.amazon.com/dp/1643971735"},
 {"title": "Mind Hacking: How to Rewire Your Brain to Stop Overthinking, Create Better Habits and Realize Your Life Goals", "author": "Jennifer Ferguson", "cats": ["Self-development"], "cover": "assets/images/book-new-128.jpg", "url": "https://www.amazon.com/dp/B07RHYMMGB"},
 {"title": "Maximize Your Potential Through the Power of Your Subconscious Mind to Develop Self-Confidence and Self-Esteem", "author": "Joseph Murphy", "cats": ["Self-development"], "cover": "assets/images/book-new-129.jpg", "url": "https://www.amazon.com/dp/1401912168"},
 {"title": "Lord Deliver Me From Negative Self Talk 2", "author": "Lynn R. Davis", "cats": ["Self-development"], "cover": "assets/images/book-new-130.jpg", "url": "https://www.amazon.com/dp/B00ME6Z0SK"},
 {"title": "10-Minute Focus: 25 Habits for Mastering Your Concentration and Eliminating Distractions", "author": "Daniel Walter", "cats": ["Self-development"], "cover": "assets/images/book-new-131.jpg", "url": "https://www.amazon.com/dp/B07JPWYYCR"},
 {"title": "The Miracle Habits: The Secret of Turning Your Moments into Miracles", "author": "Mitch Horowitz", "cats": ["Self-development"], "cover": "assets/images/book-new-132.jpg", "url": "https://www.amazon.com/dp/B07V9X1HCT"},
 {"title": "The Self-Esteem Workbook for Teens", "author": "Lisa M. Schab", "cats": ["Self-development"], "cover": "assets/images/book-new-133.jpg", "url": "https://www.amazon.com/dp/1608825825"},
 {"title": "Learning Love: Build the Best Relationships of Your Life Using Integrated Attachment Theory", "author": "Thais Gibson", "cats": ["Self-development"], "cover": "assets/images/book-new-134.jpg", "url": "https://www.amazon.com/dp/B0CM6YWJLL"},
 {"title": "The Power of Self-Esteem", "author": "Nathaniel Branden", "cats": ["Self-development"], "cover": "assets/images/book-new-135.jpg", "url": "https://www.amazon.com/dp/1558742131"},
 {"title": "Later Bloomers: 35 Folks Over Age 35 Who Found Their Passion and Purpose", "author": "Debra Eve", "cats": ["Self-development"], "cover": "assets/images/book-cover-bloomers.jpg", "url": "https://www.amazon.com/dp/B0066IG7PC"},
 {"title": "God Talks: How to Have a Friendship With God—Even if You’ve Made a Million Mistakes", "author": "Ed Rush", "cats": ["Self-development"], "cover": "assets/images/book-new-137.jpg", "url": "https://www.amazon.com/dp/B0BXFYHS6X"},
 {"title": "Mind Gym: Achieve More by Thinking Differently", "author": "Sebastian Bailey, Octavius Black", "cats": ["Self-development"], "cover": "assets/images/book-new-138.jpg", "url": "https://www.amazon.com/dp/B00H7LZW30"},
 {"title": "Wake Up and Live!", "author": "Dorothea Brande", "cats": ["Self-development"], "cover": "assets/images/book-new-139.jpg", "url": "https://www.amazon.com/dp/0399165118"},
 {"title": "My True Type: Clarifying Your Personality Type, Preferences & Functions", "author": "A.J. Drenth", "cats": ["Self-development"], "cover": "assets/images/book-new-140.jpg", "url": "https://www.amazon.com/dp/B00LKRXH8E"},
 {"title": "Entrepreneurship: Starting and Operating a Small Business", "author": "Steve Mariotti", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-141.jpg", "url": "https://www.amazon.com/dp/B0070TPILA"},
 {"title": "Fishing the Unexpected: Navigating the Unpredictable Waters of Entrepreneurship", "author": "Alejandro Mesa", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-cover-fishing.jpg", "url": "https://www.amazon.com/dp/B0DPN7MM3Q"},
 {"title": "Start Your Own Blogging Business", "author": "Jason R. Rich", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-143.jpg", "url": "https://www.amazon.com/dp/1599180472"},
 {"title": "Boss It: Control Your Time, Your Income and Your Life", "author": "Carl Reader", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-144.jpg", "url": "https://www.amazon.com/dp/1789666414"},
 {"title": "Africa Rise And Shine: How a Nigerian Entrepreneur from Humble Beginnings Grew a Business to $16 Billion", "author": "Jim Ovia", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-145.jpg", "url": "https://www.amazon.com/dp/1946633402"},
 {"title": "Write Your Business Plan: Get Your Plan in Place and Your Business off the Ground", "author": "The Staff of Entrepreneur Media, Inc", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-146.jpg", "url": "https://www.amazon.com/dp/1599185571"},
 {"title": "Guerrilla Social Media Marketing", "author": "Jay Conrad Levinson", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-cover-guerrilla.jpg", "url": "https://www.amazon.com/dp/1599183838"},
 {"title": "How to Make Big Money In Your Own Small Business", "author": "Jeffrey J. Fox", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-148.jpg", "url": "https://www.amazon.com/dp/0786868252"},
 {"title": "Start Your Own Business: The Only Startup Book You'll Ever Need", "author": "The Staff of Entrepreneur Media, Inc", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-149.jpg", "url": "https://www.amazon.com/dp/1599185563"},
 {"title": "Think Like an Entrepreneur, Act Like a CEO", "author": "Beverly E. Jones", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-150.jpg", "url": "https://www.amazon.com/dp/B017LS8U5A"},
 {"title": "Awakening the Entrepreneur Within", "author": "Michael E. Gerber", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-151.jpg", "url": "https://www.amazon.com/dp/0061568147"},
 {"title": "Boss Life: Surviving My Own Small Business", "author": "Paul Downs", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-152.jpg", "url": "https://www.amazon.com/dp/0399172335"},
 {"title": "No B.S. Direct Marketing", "author": "Dan S. Kennedy", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-153.jpg", "url": "https://www.amazon.com/dp/1932531572"},
 {"title": "The Entrepreneur Mind", "author": "Kevin D. Johnson", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-154.jpg", "url": "https://www.amazon.com/dp/0988479702"},
 {"title": "Kings of Crypto: One Startup's Quest to Take Cryptocurrency Out of Silicon Valley and Onto Wall Street", "author": "Jeff John Roberts", "cats": ["Business and entrepreneurship"], "cover": "assets/images/book-new-155.jpg", "url": "https://www.amazon.com/dp/1647820189"},
 {"title": "Beyond Bratwurst: A History of Food in Germany", "author": "Ursula Heinzelmann", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-156.jpg", "url": "https://www.amazon.com/dp/1780232721"},
 {"title": "Lobster Rolls and Blueberry Pie", "author": "Rebecca Charles", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-157.jpg", "url": "https://www.amazon.com/dp/006051583X"},
 {"title": "Kitchen Culture in America: Popular Representations of Food, Gender, and Race", "author": "Sherrie A. Inness", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-cover-kitchen.jpg", "url": "https://www.amazon.com/dp/0812217357"},
 {"title": "Inside the California Food Revolution: Thirty Years That Changed Our Culinary Consciousness", "author": "Joyce Goldstein", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-159.jpg", "url": "https://www.amazon.com/dp/0520268199"},
 {"title": "British Food: An Extraordinary Thousand Years of History", "author": "Colin Spencer", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-160.jpg", "url": "https://www.amazon.com/dp/0231131100"},
 {"title": "The Adobo Road Cookbook: A Filipino Food Journey-From Food Blog, to Food Truck, and Beyond [Filipino Cookbook, 99 Recipes]", "author": "Marvin Gapultos", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-161.jpg", "url": "https://www.amazon.com/dp/0804842574"},
 {"title": "The Settler's Cookbook: A Memoir of Love, Migration and Food", "author": "Yasmin Alibhai-Brown", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-162.jpg", "url": "https://www.amazon.com/dp/1846270839"},
 {"title": "Cuisine and Culture: A History of Food & People", "author": "Linda Civitello", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-163.jpg", "url": "https://www.amazon.com/dp/0471202800"},
 {"title": "Longthroat Memoirs: Soups, Sex and Nigerian Taste Buds", "author": "Yemisi Aribisala", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-164.jpg", "url": "https://www.amazon.com/dp/191111526X"},
 {"title": "How Would You Like Your Mammoth? 12,000 Years of Culinary History in 50 Bite-size Essays", "author": "Uta Seeburg", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-165.jpg", "url": "https://www.amazon.com/dp/1891011596"},
 {"title": "Brooklyn in Love: A Delicious Memoir of Food, Family, and Finding Yourself", "author": "Amy Thomas", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-166.jpg", "url": "https://www.amazon.com/dp/1492645915"},
 {"title": "The Victory Garden Cookbook", "author": "Marian Morash", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-167.jpg", "url": "https://www.amazon.com/dp/039470780X"},
 {"title": "History of Food", "author": "Maguelonne Toussaint-Samat", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-168.jpg", "url": "https://www.amazon.com/dp/0631194975"},
 {"title": "The Food of Spain", "author": "Claudia Roden", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-169.jpg", "url": "https://www.amazon.com/dp/0061969621"},
 {"title": "A History of Food in 100 Recipes", "author": "William Sitwell", "cats": ["Food, culture and lifestyle"], "cover": "assets/images/book-new-170.jpg", "url": "https://www.amazon.com/dp/0007411995"}
];
var MONTH_BOOKS=[{"title": "All the Silent Spaces: A Memoir", "author": "Christine Ristaino", "cats": [], "cover": "assets/images/book-new-171.jpg", "url": "https://www.amazon.com/dp/1631525697"}, {"title": "Self and I: A Memoir of Literary Ambition", "author": "Matthew De Abaitua", "cats": [], "cover": "assets/images/book-cover-selfi.jpg", "url": "https://www.amazon.com/dp/1785630644"}];
var FEATURED_AUTHORS=[{"genre": "Finance", "name": "Jay Zigmont", "title": "The Childfree Guide to Life and Money", "photo": "assets/images/author-0.jpg", "url": "https://www.amazon.com/stores/author/B01CSP05AO"}, {"genre": "Finance", "name": "Pete Matthew", "title": "The Meaningful Money Retirement Guide", "photo": "assets/images/author-1.jpg", "url": "https://www.amazon.com/stores/author/B07HNWFNLZ"}, {"genre": "Finance", "name": "Nancy Birtwhistle", "title": "The Green Budget Guide", "photo": "assets/images/author-2.jpg", "url": "https://www.amazon.com/stores/author/B08PW4SSZT"}, {"genre": "Finance", "name": "Paris Woods", "title": "The Black Girl's Guide to Financial Freedom", "photo": "assets/images/author-3.jpg", "url": "https://www.amazon.com/stores/author/B09GLL83X2"}, {"genre": "Finance", "name": "Ted D. Snow", "title": "Investing QuickStart Guide", "photo": "assets/images/author-4.jpg", "url": "https://www.amazon.com/stores/author/B07H732R3J"}, {"genre": "Memoir", "name": "Anne Abel", "title": "Mattie, Milo, and Me", "photo": "assets/images/author-5.jpg", "url": "https://www.amazon.com/stores/author/B0CZRZYK8F"}, {"genre": "Memoir", "name": "Sarah Jane Butfield", "title": "Glass Half Full", "photo": "assets/images/author-6.jpg", "url": "https://www.amazon.com/stores/author/B00GPLZW2Y"}, {"genre": "Memoir", "name": "Chris Stewart", "title": "Driving Over Lemons", "photo": "assets/images/author-7.jpg", "url": "https://www.amazon.com/stores/author/B00288XSUG"}, {"genre": "Memoir", "name": "Felice Cohen", "title": "Half In", "photo": "assets/images/author-8.jpg", "url": "https://www.amazon.com/stores/author/B0045EEHMO"}, {"genre": "Memoir", "name": "Jenny Forrester", "title": "Narrow River, Wide Sky", "photo": "assets/images/author-9.jpg", "url": "https://www.amazon.com/stores/author/B07B9VJ32V"}, {"genre": "Biography", "name": "Vernon Coleman", "title": "My Favourite Books", "photo": "assets/images/author-10.jpg", "url": "https://www.amazon.com/stores/author/B0036UNFIA"}, {"genre": "Biography", "name": "Helen Carr", "title": "The Red Prince", "photo": "assets/images/author-11.jpg", "url": "https://www.amazon.com/stores/author/B001KHRNVG"}, {"genre": "Biography", "name": "Marc Morris", "title": "King John", "photo": "assets/images/author-12.jpg", "url": "https://www.amazon.com/stores/author/B001J3NOHS"}, {"genre": "Biography", "name": "Brian Jay Jones", "title": "Jim Henson: The Biography", "photo": "assets/images/author-13.jpg", "url": "https://www.amazon.com/stores/author/B001JS1FGK"}, {"genre": "Biography", "name": "Robert Hilburn", "title": "A Few Words in Defense of Our Country", "photo": "assets/images/author-14.jpg", "url": "https://www.amazon.com/stores/author/B00JHAMAZ2"}, {"genre": "Travel", "name": "Rosie Schaap", "title": "The Slow Road North", "photo": "assets/images/author-15.jpg", "url": "https://www.amazon.com/stores/author/B00DRFQFTU"}, {"genre": "Travel", "name": "David Downie", "title": "Paris to the Pyrenees", "photo": "assets/images/author-16.jpg", "url": "https://www.amazon.com/stores/author/B001JPA1Y0"}, {"genre": "Travel", "name": "Suzanne Roberts", "title": "Bad Tourist", "photo": "assets/images/author-17.jpg", "url": "https://www.amazon.com/stores/author/B0050139XO"}, {"genre": "Travel", "name": "Rebecca Hall", "title": "Girl Gone Greek", "photo": "assets/images/author-18.jpg", "url": "https://www.amazon.com/stores/author/B00YG75RZ6"}, {"genre": "Travel", "name": "Oliver Smith", "title": "On This Holy Island", "photo": "assets/images/author-19.jpg", "url": "https://www.amazon.com/stores/author/B0BF9JQSS4"}, {"genre": "Science Fiction", "name": "Lou Iovino", "title": "Skybound", "photo": "assets/images/author-20.jpg", "url": "https://www.amazon.com/stores/author/B00IYNRUWG"}, {"genre": "Science Fiction", "name": "Jacqui Castle", "title": "The Seclusion", "photo": "assets/images/author-21.jpg", "url": "https://www.amazon.com/stores/author/B078GZFZRZ"}, {"genre": "Science Fiction", "name": "Glynn Stewart", "title": "Starship's Mage", "photo": "assets/images/author-22.jpg", "url": "https://www.amazon.com/stores/author/B00HC1WWW4"}, {"genre": "Science Fiction", "name": "J. F. Penn", "title": "End of Days", "photo": "assets/images/author-23.jpg", "url": "https://www.amazon.com/stores/author/B002BM8ICW"}, {"genre": "Science Fiction", "name": "Sarah Branson", "title": "A Merry Life", "photo": "assets/images/author-24.jpg", "url": "https://www.amazon.com/stores/author/B09XKMRKF6"}, {"genre": "Mystery / Crime / Suspense", "name": "Anthony Hulse", "title": "Pursuit of Angels", "photo": "assets/images/author-25.jpg", "url": "https://www.amazon.com/stores/author/B0034OUV7G"}, {"genre": "Mystery / Crime / Suspense", "name": "Linda Rawlins", "title": "Fatal Breach", "photo": "assets/images/author-26.jpg", "url": "https://www.amazon.com/stores/author/B00C4TPXF2"}, {"genre": "Mystery / Crime / Suspense", "name": "Charlotte Stuart", "title": "Survival Can Be Deadly", "photo": "assets/images/author-27.jpg", "url": "https://www.amazon.com/stores/author/B00GMQNV5C"}, {"genre": "Mystery / Crime / Suspense", "name": "Valerie Burns", "title": "Two Parts Sugar, One Part Murder", "photo": "assets/images/author-28.jpg", "url": "https://www.amazon.com/stores/author/B09N2NSBYD"}, {"genre": "Mystery / Crime / Suspense", "name": "Carmen Radtke", "title": "The Case of the Missing Bride", "photo": "assets/images/author-29.jpg", "url": "https://www.amazon.com/stores/author/B075F6X38C"}];
/* Books collections: Trending and Staff Picks are drawn from the verified
   lesser-known library shelf above. New Releases were all first published on
   8 December 2026 (publisher records: St. Martin's Press, Minotaur Books,
   W. W. Norton & Company and Berkley); Faith & Spirit titles are verified
   against their publisher/retailer ISBN records. Cards show cover, title and
   author only and link straight to the Amazon product page. */
var NEW_RELEASE_BOOKS=[
 {"title":"Lina & June","author":"Genevieve Wheeler","cats":[],"cover":"assets/images/book-collection-lina-june.jpg","url":"https://www.amazon.com/dp/1250280869"},
 {"title":"Pressure Point","author":"A. J. Landau","cats":[],"cover":"assets/images/book-collection-pressure-point.jpg","url":"https://www.amazon.com/dp/1250407346"},
 {"title":"The Fair Fields: My Way to Words","author":"Rosanna Warren","cats":[],"cover":"assets/images/book-collection-fair-fields.jpg","url":"https://www.amazon.com/dp/1324124156"},
 {"title":"Just in Time","author":"Emily Wibberley and Austin Siegemund-Broka","cats":[],"cover":"assets/images/book-collection-just-in-time.jpg","url":"https://www.amazon.com/dp/0593954289"}
];
var FAITH_BOOKS=[
 {"title":"Mere Christianity","author":"C. S. Lewis","cats":[],"cover":"assets/images/book-collection-mere-christianity.jpg","url":"https://www.amazon.com/dp/0060652926"},
 {"title":"The Hiding Place","author":"Corrie ten Boom","cats":[],"cover":"assets/images/book-collection-hiding-place.jpg","url":"https://www.amazon.com/dp/0800794052"},
 {"title":"Celebration of Discipline: The Path to Spiritual Growth","author":"Richard J. Foster","cats":[],"cover":"assets/images/book-collection-celebration-discipline.jpg","url":"https://www.amazon.com/dp/0062803883"},
 {"title":"Knowing God","author":"J. I. Packer","cats":[],"cover":"assets/images/book-collection-knowing-god.jpg","url":"https://www.amazon.com/dp/0830848614"}
];
var SERVICES=[
 {id:"author-websites",name:"Author Website Creation",short:"A professional home for your biography, books, news and reader contact links.",long:"Readers who hear you on BookVoice FM will look for you afterwards. We build a clean, fast author website that gathers your books, biography, events, press materials and mailing list in one place you control — no rented corner of someone else's platform.",points:["Book pages with retailer and library links","Biography, events and press kit","Newsletter signup and contact routing","Designed to match your covers, not a template"]},
 {id:"author-interviews",name:"Author Interviews",short:"Radio and podcast conversations that let readers meet the person behind the book.",long:"The flagship Author Spotlight: a hosted, prepared conversation about your book, your craft and the life around it. Recorded virtually, produced by BookVoice FM, broadcast on 88.3 FM and kept in the replay archive with your own author page.",points:["Prepared questions, agreed themes in advance","Virtual hosting, production and engineering covered","Broadcast, replay page and library shelf place","Announcement artwork for your own channels"]},
 {id:"audiobook-production",name:"Audiobook Production",short:"Narration, editing and launch support that turn your manuscript into audio.",long:"Many readers never find an hour for a paperback, but they drive, walk, cook and commute. We take your book through casting or author narration, recording, editing, mastering and retail-ready delivery so it can travel with them.",points:["Narrator casting or coached author narration","Editing, mastering and quality checks","Retail-ready files and chaptering","Launch support on BookVoice FM"]},
 {id:"book-trailers",name:"Book Trailer",short:"Short, cinematic video that gives your story a visual, shareable presence.",long:"A trailer built from your book's actual hook — not stock footage and a tagline. Cut for the places readers scroll, captioned for silent viewing, and delivered in the sizes each platform wants.",points:["Concept drawn from your opening chapters","Captions and platform-sized cuts","Voiceover and licensed music","Launch post copy to go with it"]},
 {id:"cover-redesign",name:"Book Cover Design",short:"A stronger first impression and clearer genre positioning for your book.",long:"A cover has about two seconds, usually at thumbnail size. We design yours — or reposition the cover you have — for its genre and shelf neighbours, then deliver print, ebook and audiobook versions that still look like the same book.",points:["Genre and competitor shelf review","Two design directions to choose from","Print, ebook and audiobook files","Series matching where needed"]},
 {id:"social-media-marketing",name:"Social Media Marketing",short:"Consistent author content across Instagram, TikTok and the rest of your channels.",long:"A steady, recognisable presence built from your book: passages, process, readings and reader questions, planned in batches so writing time stays writing time.",points:["Monthly content plan and artwork","Short reading and talking-head clips","Launch and seasonal campaigns","Plain-language reporting"]},
 {id:"author-publicity",name:"Author Publicity",short:"Press kits, releases and media preparation for authors reaching wider audiences.",long:"We prepare the materials journalists and podcasters actually ask for, and rehearse the questions they actually ask — so your BookVoice FM session is the start of a media run, not the whole of it.",points:["Press kit, one-sheet and author Q&A","Release writing and outreach lists","Interview preparation","Review-copy coordination"]},
 {id:"proofreading",name:"Proofreading",short:"A final, careful pass for spelling, punctuation, consistency and the small errors readers notice.",long:"The last read before your book meets its readers. We check spelling, punctuation, grammar, repeated words, names, numbers and consistency, and flag anything unclear — without flattening your voice or rewriting the book behind your back.",points:["Spelling, punctuation and grammar","Names, numbers and consistency checks","Repeated words and formatting slips","Queries flagged, your voice kept intact"]},
 {id:"editorial-manuscript",name:"Editorial",short:"Manuscript and publishing support from people who read for a living.",long:"Structural reads, chapter-level feedback and honest publishing-route advice. BookVoice FM is a broadcaster, not a publisher — which means our advice is not a sales funnel for a publishing package.",points:["Structural and developmental feedback","Opening-chapters and query review","Publishing-route guidance","No publishing contract attached"]},
 {id:"book-to-screen",name:"Book-to-Screen Adaptation",short:"Screenplay concepts, treatments and pitch materials developed from your book.",long:"Some books are already films wearing covers. We develop the logline, treatment and pitch materials that let a producer see it, and talk honestly about what adaptation changes and what it must keep.",points:["Logline and one-page pitch","Treatment and character bible","Pilot or opening-sequence pages","Producer-facing pitch deck"],process:["Read & assess — what is cinematic, what is interior","Shape — logline, structure and the adaptation choices","Write — treatment and sample pages","Pitch — deck and conversation preparation"]},
 {id:"organisation-spotlights",name:"Organisation Spotlights",short:"Interviews with founders, directors and spokespeople from publishers and institutions.",long:"Publishers, literary organisations and reading communities, interviewed on the same airwaves as our authors — credible, editorial visibility your team can point to long after broadcast.",points:["Founder or spokesperson interview","Campaign and catalogue series","Co-branded programming","Permanent replay and reporting"]}
];
var DAYS=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
var FOCUS=["Memoir","Finance","Science Fiction","Biography","Mystery, Crime & Suspense","Travel","The Readers' Choice"];
function scheduleFor(day){
 var f=FOCUS[day];
 return [
  {h:0,t:"After Midnight Library",d:"Recorded sessions and readings for the small hours.",host:"Replays",kind:"Replay"},
  {h:6,t:"First Pages",d:"Opening chapters and the day's literary headlines.",host:"Joy Rachel",kind:"Daily"},
  {h:8,t:"The Morning Shelf",d:"New titles, reading lists and what our hosts are carrying today.",host:"Joy Rachel",kind:"Daily"},
  {h:10,t:"Author Spotlight",d:"The flagship interview — one author, one book, in depth.",host:"Genevieve Wales",kind:"Interview"},
  {h:12,t:"Live Reading",d:"A passage read aloud by its author, followed by conversation.",host:"Samuel Mercy",kind:"Reading"},
  {h:14,t:"Book Discussion",d:"Hosts and guests argue lovingly about the books that stay with us.",host:"Samuel Mercy",kind:"Discussion"},
  {h:16,t:f+" Hour",d:"Today's genre in focus: "+f.toLowerCase()+" voices, titles and craft.",host:HOSTS[day%3].name,kind:"Genre hour"},
  {h:18,t:"Author Spotlight, Evening",d:"A second flagship session as the reading day winds down.",host:"Genevieve Wales",kind:"Interview"},
  {h:20,t:"The Long Conversation",d:"Craft, publishing and the life behind the book — unhurried.",host:HOSTS[(day+1)%3].name,kind:"Interview"},
  {h:22,t:"The Last Chapter",d:"Reflective essays, reader letters and soft-spoken stories to close the day.",host:"Joy Rachel",kind:"Daily"}
 ];
}
function todayIndex(){return (new Date().getDay()+6)%7}
function fmtHour(h){var d=new Date();d.setHours(h,0,0,0);return d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}
function nowAndNext(){
 var now=new Date(),day=todayIndex(),list=scheduleFor(day),cur=list[0],next=null,i;
 for(i=0;i<list.length;i++){if(now.getHours()>=list[i].h){cur=list[i];next=list[i+1]||null}}
 var nextDate=new Date(now);
 if(next){nextDate.setHours(next.h,0,0,0)}
 else{var nd=(day+1)%7;next=scheduleFor(nd)[1];nextDate.setDate(nextDate.getDate()+1);nextDate.setHours(next.h,0,0,0)}
 return {cur:cur,next:next,nextDate:nextDate,day:day};
}
var EPISODES=[
 {cat:"Author Interviews",genre:"Memoir",title:"Author Spotlight: memoir session",desc:"The next confirmed memoir interview takes this episode slot.",dur:"Interview",author:"memoir-slot"},
 {cat:"Author Interviews",genre:"Science Fiction",title:"Author Spotlight: science fiction session",desc:"World-building, near futures and the people inside them.",dur:"Interview",author:"science-fiction-slot"},
 {cat:"Book Reviews",genre:"Mystery / Crime / Suspense",title:"The Morning Shelf reviews the mystery shelf",desc:"Joy Rachel on the suspense titles our hosts keep passing around.",dur:"Reviews",author:"mystery-slot"},
 {cat:"Writing Advice",genre:"Biography",title:"Craft hour: writing a life that is not yours",desc:"Research, permission and the biographer's contract with the truth.",dur:"Craft",author:"biography-slot"},
 {cat:"Story Readings",genre:"Mystery / Crime / Suspense",title:"The Cask of Amontillado",writer:"Edgar Allan Poe",reader:"J. Butler",desc:"Poe's carnival-night tale of insult, patience and revenge beneath the palazzo — read straight through, from the story's first words to its last.",dur:"14:00",src:"assets/audio/story-cask-of-amontillado.mp3",source:"https://commons.wikimedia.org/wiki/File:Shortstory035_caskofamontillado_jb.ogg"},
 {cat:"Author Interviews",genre:"Finance",title:"Author Spotlight: finance session",desc:"Money explained by the person who wrote the book about it.",dur:"Interview",author:"finance-slot"},
 {cat:"Writing Advice",genre:"Memoir",title:"Craft hour: what memoirists leave out",desc:"Selection, structure and writing about people who are still alive.",dur:"Craft",author:"memoir-slot-two"},
 {cat:"Story Readings",genre:"Classic short story",title:"Mammon and the Archer",writer:"O. Henry",reader:"Marian Brown",desc:"A retired soap king, a son in love, and a traffic jam that money may or may not have bought — O. Henry read straight through, no introduction.",dur:"13:34",src:"assets/audio/story-mammon-and-the-archer.mp3",source:"https://commons.wikimedia.org/wiki/File:Mammon_and_the_Archer.ogg"}
];
var FAQS=[
 ["What exactly is BookVoice FM?","An independent literary media and broadcasting platform, established in 2024 and streaming worldwide at 88.3 FM. We produce author interviews, live readings, book discussions and literary programming. We are not a publisher, literary agent or retailer."],
 ["Which genres do you feature?","Our shelves are built around finance, memoir, biography and autobiography, travel, science fiction, and mystery, crime and suspense — with room for a compelling book that refuses to sit still in one genre."],
 ["How do I get my book featured?","Read the Get Featured page, then send the Submit Your Book application. Show Organizer Michael J. Helm reviews submissions and replies with the format, timing and next steps."],
 ["Is there a cost?","BookVoice FM covers virtual hosting, production, engineering and network distribution for Author Spotlight sessions. Authors may be asked for a small contribution toward regional promotion — if so, the amount and what it covers are explained in writing before you agree to anything. No surprises, ever."],
 ["Do I need a studio or special equipment?","No. Sessions are recorded virtually. A quiet room, a stable internet connection and headphones are enough — we handle the production and engineering."],
 ["Can publishers and organisations take part?","Yes. Publishers, literary organisations and reading communities can arrange catalogue spotlights, seasonal features and discussions with their authors. See the For Organisations page."],
 ["How do I know an email is really from you?","Our official contact address is support@bookvoicefm.com. If a message claiming to represent BookVoice FM ever looks doubtful, write to that address and we will confirm it before you reply or pay anything."]
];
/* Header navigation is deliberately short. Book Club, Founders,
   For Organisations and Get Featured live in the footer columns and
   sitemap, and their pages work exactly as before. */
var NAV=[["","Home"],["live","Listen Live"],["shows","Shows"],["podcasts","Podcasts"],["authors","Authors"],["books","Books"],["library","Library"],["community","Community"],["services","Services"],["about","About"],["contact","Contact"]];
var SITEMAP=[["","Home"],["live","Listen Live"],["shows","Shows & Schedule"],["podcasts","Podcasts"],["authors","Authors"],["books","Books"],["library","Author Library"],["book-club","Book Club"],["community","Community"],["founders","Founder Series"],["organisations","For Organisations"],["services","Services"],["get-featured","Get Featured"],["submit","Submit Your Book"],["seasonal","Seasonal Special"],["awards","Awards & Recognition"],["editorial","Editorial Feature"],["about","About BookVoice FM"],["verify","About & Facts — Verify Us"],["contact","Contact"],["publish","Publish Free / Author Sign-in"],["social","Social"],["privacy","Privacy"],["terms","Terms"],["disclaimer","Disclaimer"]];
function href(r){return "#/"+r}
/* Social channels, in the order Michael named them. TikTok and Instagram
   are the confirmed BookVoice FM handles and link to the real profiles.
   WhatsApp is the confirmed number Michael supplied. These three are
   the whole list — never an invented profile or phone number. */
var SOCIAL_ICONS={
 tiktok:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/></svg>',
 instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.4"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.4" cy="6.6" r="1.25" fill="currentColor" stroke="none"/></svg>',
 whatsapp:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>',
};
var SOCIALS=[
 {key:"tiktok",name:"TikTok",handle:"@bookvoice.fm",url:"https://www.tiktok.com/@bookvoice.fm",color:"#000000"},
 {key:"instagram",name:"Instagram",handle:"@bookvoicefm",url:"https://www.instagram.com/bookvoicefm",color:"#c13584"},
 {key:"whatsapp",name:"WhatsApp",handle:"+44 7577 028905",url:"https://wa.me/447577028905",color:"#128c4a"}
];
function socialAttrs(s){
 return s.url
  ? 'href="'+s.url+'" target="_blank" rel="noopener noreferrer" aria-label="BookVoice FM on '+s.name+', '+s.handle+' (opens in a new tab)"'
  : 'href="#/contact" aria-label="BookVoice FM on '+s.name+' — '+s.handle.toLowerCase()+'. Contact BookVoice FM"';
}
function socialIcon(s){return '<span class="social-ico" style="background:'+s.color+'" aria-hidden="true">'+SOCIAL_ICONS[s.key]+'</span>'}
function footerSocials(){
 return '<nav class="footer-socials" aria-label="BookVoice FM social media">'+SOCIALS.map(function(s){
  return '<a '+socialAttrs(s)+'>'+socialIcon(s)+'<span><b>'+s.name+'</b><small>'+s.handle+'</small></span></a>';
 }).join("")+'</nav>';
}
function footerSocialRow(){
 return '<nav class="footer-social-row" aria-label="Follow BookVoice FM on social media">'+SOCIALS.map(function(s){
  return '<a '+socialAttrs(s)+'>'+socialIcon(s)+'<span>'+s.name+'</span></a>';
 }).join("")+'</nav>';
}
function socialListRows(){
 return SOCIALS.map(function(s){
  return '<a '+socialAttrs(s)+'><span class="social-main">'+socialIcon(s)+'<span>'+s.name+'</span></span><span class="social-handle">'+s.handle+(s.url?" ↗":"")+'</span></a>';
 }).join("");
}
function socialCards(){
 return '<div class="social-cards">'+SOCIALS.map(function(s){
  return '<a class="social-card" '+socialAttrs(s)+'>'+socialIcon(s)+'<h3>'+s.name+'</h3><p>'+s.handle+'</p><span class="more">'+(s.url?"Open profile ↗":"Contact us →")+'</span></a>';
 }).join("")+'</div>';
}
function cover(a,label){return '<div class="cover" style="background:'+COLORS[a.color%COLORS.length]+'"><small>'+esc(label||a.genre)+'</small><b>'+esc(a.title)+'</b><i>BookVoice FM · 88.3</i></div>'}
function authorCard(a){
 return '<a class="book-card" href="#/author/'+a.id+'">'+cover(a)+'<h3>'+esc(a.slot)+'</h3><p>'+esc(a.genre)+' · Hosted by '+esc(a.host)+'</p><p style="margin-top:7px">Placeholder slot — confirmed guest and title appear here.</p><span class="more">Open author page →</span></a>';
}
function featuredAuthorCard(a){
 return '<a class="book-card" href="'+esc(a.url)+'" target="_blank" rel="noopener"><img class="author-photo" src="'+esc(a.photo)+'" alt="Photo of author '+esc(a.name)+'" loading="lazy"><h3>'+esc(a.name)+'</h3><p class="book-author">'+esc(a.title)+'</p><p>'+esc(a.genre)+' · Featured author</p><span class="more">Amazon author page \u2197</span></a>';
}
/* Real library books: cover, title and author only, linking straight to Amazon. */
function libraryBookCard(b){
 var art=b.cover?'<img class="book-cover-img" src="'+esc(b.cover)+'" alt="Cover of '+esc(b.title)+' by '+esc(b.author)+'" loading="lazy">':'<div class="book-cover-fallback" aria-hidden="true"><b>'+esc(b.title)+'</b><span>'+esc(b.author)+'</span></div>';
 return '<a class="book-card amazon-book" href="'+esc(b.url)+'" target="_blank" rel="noopener">'+art+'<h3>'+esc(b.title)+'</h3><p class="book-author">'+esc(b.author)+'</p><span class="more">View on Amazon ↗</span></a>';
}
function libraryBookByTitle(t){return LIBRARY_BOOKS.filter(function(b){return b.title===t})[0]}
function featuredAuthorByName(n){return FEATURED_AUTHORS.filter(function(a){return a.name===n})[0]}
function librarySlots(){
 return AUTHORS.filter(function(a){return a.genre==="Science Fiction"});
}
function episodeRow(e,i){
 if(e.src){
  return '<div class="episode is-real"><button class="ep-play" data-episode="'+i+'" aria-pressed="false" aria-label="Play '+esc(e.title)+' by '+esc(e.writer)+', read by '+esc(e.reader)+'">▶</button><div><span class="tag">'+esc(e.cat)+'</span><h3>'+esc(e.title)+'</h3><p>'+esc(e.desc)+'</p><p class="ep-credit">By '+esc(e.writer)+' · Read by '+esc(e.reader)+' · LibriVox recording, public domain · <a href="'+esc(e.source)+'" target="_blank" rel="noopener noreferrer">Source ↗</a></p></div><span class="ep-time"><span class="ep-dur">'+esc(e.dur)+'</span></span></div>';
 }
 return '<div class="episode"><button class="ep-play" data-episode="'+i+'" aria-label="Preview player for '+esc(e.title)+'">▶</button><div><span class="tag">'+esc(e.cat)+'</span><h3><a href="#/author/'+e.author+'" style="text-decoration:none">'+esc(e.title)+'</a></h3><p>'+esc(e.desc)+' Placeholder episode slot.</p></div><span class="ep-time small">'+esc(e.dur)+'<br><a href="#/author/'+e.author+'">Author page</a></span></div>';
}
/* Roger Darnell's recorded Author Spotlight interview on the homepage
   shelf. It sits on the side: it never autoplays and is not the main
   player track, but its own button loads it into the shared player. */
function shelfInterviewRow(){
 return '<div class="episode is-real"><button class="ep-play" data-shelf-episode aria-pressed="false" aria-label="Play Arc of the Poet by Roger Darnell, interviewed by Joy Rachel">\u25b6</button><div><span class="tag">Author Interviews</span><h3>Arc of the Poet | How a Creative Career Makes Room for Artistry</h3><p>Joy Rachel talks with Roger Darnell about <em>Arc of the Poet</em> and how a creative career makes room for artistry.</p><p class="ep-credit">By Roger Darnell \u00b7 Interviewed by Joy Rachel</p></div><span class="ep-time"><span class="ep-dur">29:53</span></span></div>';
}
function faqHtml(list){return list.map(function(f){return "<details><summary>"+esc(f[0])+"</summary><p>"+esc(f[1])+"</p></details>"}).join("")}
function pageHero(kicker,title,lede,crumbs){
 return '<div class="pagehero"><div class="wrap">'+(crumbs?'<p class="crumbs">'+crumbs+'</p>':"")+'<p class="kicker">'+esc(kicker)+'</p><h1>'+title+'</h1>'+(lede?'<p class="lede">'+lede+'</p>':"")+'</div></div>';
}

function grandHero(kicker,title,lede,crumbs,chips,cls){
 return '<div class="grand-hero'+(cls?" "+cls:"")+'"><figure class="grand-hero-photo"><img src="assets/images/hero-library.jpg" alt="A vaulted, lamp-lit library aisle lined floor to ceiling with dark wooden bookshelves and leather-bound books, glowing amber"></figure><div class="wrap">'+(crumbs?'<p class="crumbs">'+crumbs+'</p>':"")+'<p class="kicker">'+esc(kicker)+'</p><h1>'+title+'</h1>'+(lede?'<p class="lede">'+lede+'</p>':"")+(chips?'<div class="grand-chips">'+chips.map(function(c){return "<span>"+esc(c)+"</span>"}).join("")+'</div>':"")+'</div></div>';
}
function head(kicker,title,lede,action){
 return '<div class="head"><div><p class="kicker">'+esc(kicker)+'</p><h2>'+title+'</h2>'+(lede?'<p class="lede">'+lede+'</p>':"")+'</div>'+(action||"")+'</div>';
}
function newsletter(){
 return '<section class="section newsletter"><div class="wrap grid2" style="align-items:center"><div><p class="kicker" style="color:#f0ba5e">The weekly shelf</p><h2>One letter a week.<br>Only books worth opening.</h2><p class="lede" style="margin-top:14px">Confirmed guests, new replays, the book of the week and one passage we cannot stop thinking about. No noise — we are a radio station, we know the difference.</p></div>'+
 '<form class="inline-form" data-mailform data-subject="Subscribe me to the BookVoice FM weekly shelf"><label style="position:absolute;left:-9999px" for="nl-'+Math.random().toString(36).slice(2,7)+'">Email</label><input type="email" name="Email" placeholder="you@example.com" required autocomplete="email" aria-label="Email address for the weekly newsletter"><button class="btn btn-amber" type="submit">Join the letter</button><p class="status" role="status" style="color:#f0ba5e;width:100%"></p></form></div></section>';
}
function ctaBand(title,text,btn,route){
 return '<section class="section darkband"><div class="wrap" style="text-align:center"><p class="kicker">BookVoice FM · 88.3</p><h2>'+title+'</h2><p class="lede" style="margin:16px auto 28px">'+text+'</p><a class="btn btn-amber" href="#/'+route+'">'+btn+'</a></div></section>';
}
function field(label,name,attrs,full){
 return '<div class="field'+(full?" full":"")+'"><label>'+esc(label)+'<input name="'+esc(name)+'" '+(attrs||"")+' style="margin-top:7px"></label></div>';
}
function selectField(label,name,options,full,selected){
 return '<div class="field'+(full?" full":"")+'"><label>'+esc(label)+'<select name="'+esc(name)+'" style="margin-top:7px">'+options.map(function(o){return '<option'+(o===selected?" selected":"")+'>'+esc(o)+'</option>'}).join("")+'</select></label></div>';
}
function areaField(label,name,attrs){
 return '<div class="field full"><label>'+esc(label)+'<textarea name="'+esc(name)+'" '+(attrs||"")+' style="margin-top:7px"></textarea></label></div>';
}
function scheduleList(day){
 var isToday=day===todayIndex(),nn=nowAndNext();
 return scheduleFor(day).map(function(s){
  var now=isToday&&s.t===nn.cur.t&&s.h===nn.cur.h, next=isToday&&nn.next&&s.t===nn.next.t&&s.h===nn.next.h;
  return '<div class="slot'+(now?" is-now":"")+'"><time>'+fmtHour(s.h)+'</time><div><h3>'+esc(s.t)+(now?' <span class="tag live">Now</span>':"")+(next?' <span class="tag amber">Up next</span>':"")+'</h3><p>'+esc(s.d)+'</p></div><span class="slot-host">'+esc(s.host)+'<br><span class="tag">'+esc(s.kind)+'</span></span></div>';
 }).join("");
}

var PAGES={};
PAGES[""]=function(){
 var nn=nowAndNext();
 var heroGenres=[["Finance",0],["Memoir",1],["Biography",2],["Travel",3],["Science Fiction",4],["Mystery",5]];
 var heroSlot=function(a){
  return '<a class="hero-book" href="#/author/'+a.id+'" aria-label="'+esc(a.slot)+' — placeholder author slot. Open the author page"><div class="cover" style="background:'+COLORS[a.color%COLORS.length]+'"><small>'+esc(a.genre)+'</small><b>'+esc(a.title)+'</b><i>Placeholder author slot</i></div></a>';
 };
 /* Centre book: The Sweet Blue Distance — Rosina Lippi, published as Sara Donati
    (Berkley paperback, ISBN 9781984805065 / ASIN 1984805061). Left book:
    Arc of the Poet: A Poetic Memoir — Roger Darnell (DW Books paperback,
    ISBN 9798987010808 / ASIN B0BLG6SVFT); its cover art is square, so it is
    shown in a book-shaped crop that keeps the whole title and author name.
    Right book: Two Minds One Rhythm — Edward Blackmon, Jr. and Barbara
    Blackmon (Elite Online Publishing paperback, ISBN 9781971310275 /
    ISBN-10 1971310271, verified via AbeBooks and Booktopia; cover from
    the book's official site, visually confirmed). */
 var heroBooks='<a class="hero-book" href="https://www.amazon.com/dp/B0BLG6SVFT" target="_blank" rel="noopener" aria-label="Arc of the Poet by Roger Darnell — view the book on Amazon (opens in a new tab)"><img class="hero-book-cover" style="aspect-ratio:2/3;object-fit:cover" src="assets/images/arc-of-the-poet-cover.jpg" alt="Book cover of Arc of the Poet: A Poetic Memoir by Roger Darnell: pale blue lettering over a dark forest and a grassy field at dusk" width="1200" height="1200"></a>'+
  '<a class="hero-book" href="https://www.amazon.com/dp/1984805061" target="_blank" rel="noopener" aria-label="The Sweet Blue Distance by Rosina Lippi, published as Sara Donati — view the book on Amazon (opens in a new tab)"><img class="hero-book-cover" src="assets/images/the-sweet-blue-distance-cover.jpg" alt="Book cover of The Sweet Blue Distance by Sara Donati (Rosina Lippi): a rider on horseback silhouetted against a painted blue and amber sunset sky" width="300" height="453"></a>'+
  '<a class="hero-book" href="https://www.amazon.com/dp/1971310271" target="_blank" rel="noopener" aria-label="Two Minds, One Rhythm by Edward Blackmon, Jr. and Barbara Blackmon \u2014 view the book on Amazon (opens in a new tab)"><img class="hero-book-cover" src="assets/images/two-minds-one-rhythm-cover.jpg" alt="Book cover of Two Minds One Rhythm by Edward Blackmon, Jr. and Barbara Blackmon: gold lettering on deep red, torn across the middle to reveal a cracked blue band" width="1873" height="2700"></a>';
 return '<section class="home-hero">'+
 '<figure class="home-hero-photo"><img src="assets/images/hero-library.jpg" alt="A vaulted, lamp-lit library aisle lined floor to ceiling with dark wooden bookshelves and leather-bound books, glowing amber"></figure>'+
 '<svg class="hero-soundwave" viewBox="0 0 1440 190" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#f0ba5e" stroke-width="1.6"><path opacity=".5" d="M0 98 C120 28 210 168 330 98 S540 18 660 98 S870 178 990 98 S1190 22 1310 98 S1410 138 1440 112"/><path opacity=".32" d="M0 118 C140 58 230 178 360 116 S570 42 700 116 S910 188 1040 114 S1240 48 1360 112 S1420 132 1440 124"/><path opacity=".2" d="M0 78 C110 8 200 142 320 76 S520 -2 650 78 S850 154 980 76 S1180 4 1300 78 S1400 112 1440 92"/></g></svg>'+
 '<div class="wrap home-hero-inner"><div class="hero-main">'+
 '<div class="hero-copy">'+
 '<p class="hero-eyebrow"><span class="live-dot" aria-hidden="true"></span> BookVoice FM · 88.3 · Streaming Worldwide</p>'+
 '<h1>Where authors, <em>stories</em> &amp; readers connect.</h1>'+
 '<p class="hero-lede">Step into the studio between the shelves. Author interviews, live readings and literary conversations — prepared with care, broadcast around the clock, and kept on the shelf where new readers can find them.</p>'+
 '<div class="hero-ctas"><a class="btn btn-amber" href="#/live">▶&nbsp; Listen Live</a><a class="btn btn-hero-outline" href="#/get-featured">Feature Your Book</a></div>'+
 '<div class="hero-genres"><p class="hero-genres-label">Browse the shelves</p><nav class="hero-genre-chips" aria-label="Browse the library by genre">'+heroGenres.map(function(g){return '<a href="#/library/'+g[1]+'">'+g[0]+'</a>'}).join("")+'</nav></div>'+
 '</div>'+
 '<div class="hero-stage">'+
 '<div class="hero-dial" aria-hidden="true"><span class="hero-dial-needle"></span><div class="hero-dial-center"><small>BookVoice</small><b>88.3</b><span>FM</span></div></div>'+
 '<div class="hero-studio-note"><span class="onair">In the studio</span><p>Prepared questions. Unhurried conversations. Books in their authors\' own voices.</p></div>'+
 '<div class="hero-books">'+heroBooks+'</div>'+
 '</div></div>'+
 '<div class="hero-player" data-track-region aria-label="BookVoice FM player — The Sweet Blue Distance by Rosina Lippi, interviewed by Joy Rachel">'+
 '<button class="play-btn" data-playtoggle aria-label="Play The Sweet Blue Distance by Rosina Lippi, interviewed by Joy Rachel" aria-pressed="false">▶</button>'+
 '<div><span class="onair" data-track-state>Ready to play · BookVoice FM 88.3</span><div class="now-title" data-track-title>The Sweet Blue Distance</div><div class="now-meta" data-track-meta>Rosina Lippi · Interviewed by Joy Rachel</div><div class="wave" data-wave aria-hidden="true"></div>'+'<div class="seek"><span data-time-cur>0:00</span><input type="range" data-seek min="0" max="1000" value="0" aria-label="Seek in The Sweet Blue Distance by Rosina Lippi, interviewed by Joy Rachel"><span data-time-dur>30:26</span></div>'+'</div>'+
 '<div class="hero-next"><p class="hero-next-label">Up next</p><p class="hero-next-title" id="countdownShow">'+esc(nn.next.t)+'</p><p class="hero-next-meta">'+fmtHour(nn.next.h)+' · '+esc(nn.next.host)+' · your local time</p>'+
 '<div class="hero-clock" role="timer" aria-label="Time until the next programme"><div><b id="cdH">--</b><span>Hours</span></div><div><b id="cdM">--</b><span>Mins</span></div><div><b id="cdS">--</b><span>Secs</span></div></div>'+
 '<div class="volume"><label for="volHome">Volume</label><input type="range" id="volHome" min="0" max="100" value="75" data-volume><span data-volume-out>75%</span></div></div>'+
 '<p class="hero-player-note" data-track-note="home">Hear Joy Rachel interview Rosina Lippi about <em>The Sweet Blue Distance</em> — pause or play it at any time, and it keeps playing as you browse. <a href="#/live">Open the Listen Live page</a></p>'+
 '</div>'+
 '<div class="hero-trust"><span><b>Est. 2024</b></span><span><b>Independent literary media</b></span><span><b>88.3 FM, streaming worldwide</b></span><span>Show Organizer&nbsp;<b>Michael J. Helm</b></span></div>'+
 '</div></section>'+

 '<section class="section"><div class="wrap"><div class="grid2" style="align-items:stretch">'+
 '<a class="card" href="#/editorial" style="padding:38px"><span class="tag amber">Editorial feature</span><h2 style="margin:16px 0 12px">Inside the book, beyond the interview</h2><p class="lede">Our magazine-length features go where a broadcast cannot: the synopsis, the author in their own words, and the story behind the story. The first feature slot is ready for its book.</p><span class="more">Read the editorial feature →</span></a>'+
 '<div class="path dark"><span class="tag amber">Upcoming interview</span><h3>'+esc(nn.next.t)+'</h3><p>'+esc(nn.next.d)+' Confirmed guests are named here as soon as a session is booked — never before.</p><div class="countdown" style="margin-top:22px"><div><div class="countdown-label">Starts</div><div class="countdown-show">'+fmtHour(nn.next.h)+' · your local time</div></div><div class="clock"><div><b data-cd="h">--</b><span>Hours</span></div><div><b data-cd="m">--</b><span>Mins</span></div><div><b data-cd="s">--</b><span>Secs</span></div></div></div><p style="margin-top:24px"><a class="btn btn-amber btn-sm" href="#/shows">See the full schedule</a></p></div>'+
 '</div></div></section>'+

 '<section class="section band"><div class="wrap">'+head("Two ways in","However you arrive,<br>there is a microphone for you.","BookVoice FM is a broadcaster, not a publisher, literary agent or retailer. We make programmes about books — and help the people behind them be heard.")+
 '<div class="grid2"><article class="path dark"><span class="tag amber">For authors</span><h3>Your book, in your own voice</h3><p>An Author Spotlight conversation built around your book — how it began, what it cost you, and why a reader should open it tonight.</p><ul><li>Author Spotlight interviews &amp; live readings</li><li>Proofreading and Editorial</li><li>Book Trailer, Book Cover Design and audiobooks</li><li>Publicity, social marketing and publishing support</li></ul><a class="btn btn-amber" href="#/submit">Submit your book</a></article>'+
 '<article class="path light"><span class="tag">For organisations &amp; publishers</span><h3>Bring a whole catalogue to air</h3><p>Publishers, literary organisations and reading communities can spotlight a list, a season or a mission — with programming shaped around it.</p><ul><li>Organisation and publisher spotlights</li><li>Seasonal features and reading campaigns</li><li>Book discussions with your authors</li><li>Book-to-screen adaptation conversations</li></ul><a class="btn btn-ink" href="#/organisations">For Organisations</a></article></div></div></section>'+

 '<section class="section"><div class="wrap">'+head("Author services","Everything around the broadcast","A radio station first — with a studio of services for authors who want their book heard, seen and remembered.",'<a class="btn btn-outline" href="#/services">All services</a>')+
 '<div class="services-grid">'+SERVICES.map(function(s,i){return '<a class="service-cell" href="#/services/'+s.id+'"><span class="service-num">'+String(i+1).padStart(2,"0")+'</span><h3>'+esc(s.name)+'</h3><p>'+esc(s.short)+'</p><span class="more">Learn more →</span></a>'}).join("")+'</div></div></section>'+

 '<section class="section band"><div class="wrap">'+head("How being featured works","Four steps to the microphone","Clear from the first email: what happens, what we need from you, and what you receive — agreed in writing before anything is recorded.")+
 '<div class="steps">'+[["Tell us about the book","Send the short application — title, genre, a link, and the story behind it in your own words."],["We plan the session","Show Organizer Michael J. Helm confirms the format, host and timing with you, including any costs, in writing."],["You record, virtually","A relaxed, hosted conversation from wherever you are — hosting, production and engineering handled by BookVoice FM."],["It airs, then lives on","Your session broadcasts on 88.3 FM, joins the replay archive, and your book takes its place in the library."]].map(function(s){return '<article class="step"><h3>'+s[0]+'</h3><p>'+s[1]+'</p></article>'}).join("")+'</div>'+
 '<p style="margin-top:28px"><a class="btn btn-amber" href="#/get-featured">Get Featured — the full picture</a></p></div></section>'+

 '<section class="section darkband"><div class="wrap">'+head("The author library","Browse the BookVoice shelf","Real books from the library, across the genres we champion — open any cover to see the book on Amazon.",'<a class="btn btn-amber" href="#/library">Search the library</a>')+
 '<div class="grid4">'+["The Childfree Guide to Life and Money","Lucky: A Kiwi Memoir","Green Tea and Gunsmoke: Travelling in Sri Lanka","The Nameless Dead"].map(function(t){return libraryBookCard(libraryBookByTitle(t))}).join("")+'</div></div></section>'+

 '<section class="section"><div class="wrap grid2" style="align-items:center"><div><p class="kicker">For organisations</p><h2>Not only authors.<br>Catalogues and missions are on air too.</h2><p class="lede" style="margin-top:15px">One professionally hosted conversation, broadcast worldwide and archived for replay — visibility your organisation can point to, with the same editorial standards as every author session.</p><p style="margin-top:24px"><a class="btn btn-ink" href="#/organisations">Organisation formats &amp; process</a></p></div>'+
 '<div class="grid2" style="gap:14px">'+[["Global airtime","Streaming worldwide at 88.3 FM, around the clock."],["Permanent replay","Every feature lives on in the sessions archive."],["Full promotion","Artwork, social clips and newsletter placement."],["Honest standards","No invented numbers, ever. See Verify Us."]].map(function(c){return '<div class="card"><h3>'+c[0]+'</h3><p class="small" style="margin-top:7px">'+c[1]+'</p></div>'}).join("")+'</div></div></section>'+

 '<section class="section band"><div class="wrap">'+head("Know who we are","An independent literary broadcaster — not a publisher","We produce and promote. We do not publish books, sell publishing packages or operate as a literary agency or retailer.")+
 '<div class="grid2"><div class="card"><h3 style="margin-bottom:18px">What we do</h3><ul class="ticklist"><li>Broadcast literary programmes, 24/7</li><li>Interview authors and organisations</li><li>Produce podcasts, readings and audiobooks</li><li>Promote books to readers who listen</li><li>Build reading communities and a book club</li></ul></div>'+
 '<div class="card"><h3 style="margin-bottom:18px">What we do not do</h3><ul class="ticklist crosslist"><li>Publish or print books</li><li>Sell publishing contracts or packages</li><li>Act as a literary agent or retailer</li><li>Invent listener numbers or testimonials</li><li>Promise bestseller lists</li></ul></div></div></div></section>'+

 '<section class="section darkband"><div class="wrap grid2" style="align-items:center"><div><p class="kicker">Audiobook production</p><h2>Your story does not have to stop at the page</h2><p class="lede" style="margin-top:15px">Readers are listening while driving, commuting, exercising, travelling and cooking. An audiobook turns those hours into reading time — and your BookVoice FM interview becomes its launch.</p><p style="margin-top:24px"><a class="btn btn-amber" href="#/services/audiobook-production">Audiobook production</a></p></div>'+
 '<div class="badge-art"><p class="small" style="color:#a9b8ca;letter-spacing:.14em;text-transform:uppercase;font-weight:800">Every feature includes</p><div class="freq">88.3 FM</div><p style="font-family:var(--serif);font-size:1.3rem">As Heard on BookVoice FM</p><p class="small" style="color:#a9b8ca;margin-top:10px">Your own author page, a permanent replay, a library shelf place and this badge for your book and website.</p><p style="margin-top:18px"><a class="btn btn-ghost btn-sm" href="#/get-featured">What a feature includes</a></p></div></div></section>'+

 '<section class="section"><div class="wrap">'+head("Recent interviews","Missed it live? The shelf remembers.","Recorded Author Spotlight sessions, live readings and craft hours — Joy Rachel's conversation with Roger Darnell leads the shelf.",'<a class="btn btn-outline" href="#/podcasts">All podcasts</a>')+
 shelfInterviewRow()+EPISODES.slice(0,3).map(episodeRow).join("")+'<p class="status" data-episode-status role="status"></p></div></section>'+

 '<section class="section band"><div class="wrap"><div class="letter"><p class="kicker">From the Show Organizer</p><h2>“Every serious book deserves a serious conversation.”</h2><p>BookVoice FM exists for the moment an author stops pitching and starts talking — about the chapter that would not behave, the research that changed their mind, the reader they pictured at 2 a.m. That is the conversation we prepare for, record carefully, and keep on the shelf where new readers can find it.</p><p>Whether you arrive with a memoir, a finance book, a distant planet or a whole publisher\'s catalogue, the promise is the same: prepared questions, honest numbers, and everything agreed in writing before the microphone opens.</p><p class="sig">Michael J. Helm</p><p class="small">Show Organizer · BookVoice FM · <a href="#/about">Meet the team</a></p></div></div></section>'+

 '<section class="section"><div class="wrap">'+head("Featured session","Watch the featured author conversation","Press play to watch the featured session.")+
 '<div style="position:relative;width:100%;aspect-ratio:16/9;border-radius:18px;overflow:hidden;background:#000"><iframe src="https://drive.google.com/file/d/1JBNBS6B-OniKPKuXfhJNuBuzu8DV8if-/preview" title="Featured Author Spotlight session" allow="autoplay; fullscreen" allowfullscreen loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>'+
 '<div class="grid3" style="margin-top:22px">'+
 '<a class="card" href="#/books"><span class="tag amber">Book of the week</span><h3 style="margin:12px 0 7px">Title to be announced</h3><p class="small">Chosen from this week\'s Author Spotlight sessions.</p><span class="more">Books &amp; collections →</span></a>'+
 '<a class="card" href="#/books"><span class="tag amber">Book of the month</span><h3 style="margin:12px 0 7px">Title to be announced</h3><p class="small">The conversation our hosts keep returning to.</p><span class="more">This month\'s collection →</span></a>'+
 '<a class="card" href="#/awards"><span class="tag">Recognition</span><h3 style="margin:12px 0 7px">BookVoice FM recognition</h3><p class="small">How featured books are recognised — and the slots waiting for them.</p><span class="more">Awards page →</span></a></div></div></section>'+

 '<section class="section band"><div class="wrap">'+head("Featured authors","Faces on the shelf","Authors from the directory, across finance, memoir, travel and mystery — open a card for the author's Amazon page.",'<a class="btn btn-outline" href="#/authors">Author directory</a>')+
 '<div class="grid4">'+["Pete Matthew","Anne Abel","Rosie Schaap","Linda Rawlins"].map(function(n){return featuredAuthorCard(featuredAuthorByName(n))}).join("")+'</div></div></section>'+

 '<section class="section"><div class="wrap">'+head("Shows & weekly schedule","A different genre every day","The same dependable rhythm around the clock, with a different shelf in the spotlight. Times are shown in your local time.",'<a class="btn btn-outline" href="#/shows">Full schedule</a>')+
 '<div class="day-cards">'+DAYS.map(function(d,i){return '<a class="day-card" href="#/shows/'+i+'"><h3>'+d+(i===todayIndex()?' <span class="tag live">Today</span>':"")+'</h3><p>'+esc(FOCUS[i])+' in focus</p><p>10 programmes</p></a>'}).join("")+'</div>'+
 '<div class="grid3" style="margin-top:26px">'+[["Trending on the shelf","The titles listeners return to between broadcasts.","books"],["The book club pick","One book, a month of discussion prompts, everyone welcome.","book-club"],["Community","Discussion topics, the listeners\' poll and upcoming events.","community"]].map(function(c){return '<a class="card" href="#/'+c[2]+'"><h3>'+c[0]+'</h3><p class="small" style="margin-top:8px">'+c[1]+'</p><span class="more">Open →</span></a>'}).join("")+'</div></div></section>'+

 '<section class="section band"><div class="wrap grid2"><div><p class="kicker">Questions</p><h2>Before you step up to the mic</h2><p class="lede" style="margin-top:14px">Anything else? Write to <a href="mailto:'+SUPPORT+'" style="font-weight:800">'+SUPPORT+'</a> — a person reads it.</p></div><div>'+faqHtml(FAQS)+'</div></div></section>'+
 newsletter();
};

PAGES.live=function(){
 var nn=nowAndNext();
 return pageHero("Listen Live · 88.3 FM","Tune in. <em>Listen live.</em>","Author interviews, live readings and book discussions around the clock. The player below carries Joy Rachel\u2019s interview with Rosina Lippi about The Sweet Blue Distance; today\u2019s schedule follows in your local time.",'<a href="#/">Home</a> / Listen Live')+
 '<section class="player-band"><div class="wrap player"><button class="play-btn" data-playtoggle aria-label="Play The Sweet Blue Distance by Rosina Lippi, interviewed by Joy Rachel" aria-pressed="false">▶</button><div><span class="onair" data-track-state>Ready to play · BookVoice FM 88.3</span><div class="now-title" data-track-title>The Sweet Blue Distance</div><div class="now-meta" data-track-meta>Rosina Lippi · Interviewed by Joy Rachel</div><div class="wave" data-wave aria-hidden="true"></div>'+'<div class="seek"><span data-time-cur>0:00</span><input type="range" data-seek min="0" max="1000" value="0" aria-label="Seek in The Sweet Blue Distance by Rosina Lippi, interviewed by Joy Rachel"><span data-time-dur>30:26</span></div>'+'<p class="small track-note" data-track-note="live"></p></div><div class="player-side"><p class="small" style="color:#a9b8ca">Up next</p><p style="font-family:var(--serif);font-size:1.15rem">'+esc(nn.next.t)+'</p><p class="small" style="color:#a9b8ca">'+fmtHour(nn.next.h)+' · '+esc(nn.next.host)+'</p><div class="volume"><label for="volLive">Volume</label><input type="range" id="volLive" min="0" max="100" value="75" data-volume><span data-volume-out>75%</span></div></div></div></section>'+
 '<section class="section"><div class="wrap"><div class="grid2" style="align-items:start;grid-template-columns:1.25fr .75fr" id="liveCols"><div>'+
 head("Today · "+DAYS[todayIndex()],"Today's schedule","Genre in focus: "+esc(FOCUS[todayIndex()])+".")+
 '<div>'+scheduleList(todayIndex())+'</div><p style="margin-top:22px"><a class="btn btn-outline" href="#/shows">The whole week</a></p></div>'+
 '<aside class="chat"><span class="tag live">Live chat · preview</span><h3 style="margin:13px 0 6px">The listening room</h3><p class="small">Say hello to fellow listeners. In this preview, messages stay in your browser and are not sent anywhere.</p><div class="chat-log" id="chatLog"><div class="chat-msg"><b>BookVoice FM</b><br>Welcome to the listening room. Tell us what you are reading.</div></div><form id="chatForm"><div class="fields" style="grid-template-columns:1fr">'+field("Your name","chatName",'required placeholder="Name"')+field("Message","chatText",'required placeholder="I am reading…"')+'</div><button class="btn btn-amber" type="submit" style="width:100%;margin-top:14px">Post to the room</button></form></aside>'+
 '</div></div></section>'+
 ctaBand("Hear your own book here","Author Spotlight sessions are recorded virtually, wherever you are in the world.","Submit your book","submit");
};

PAGES.shows=function(arg){
 var day=arg!=null&&arg!==""?Math.min(6,Math.max(0,parseInt(arg,10)||0)):todayIndex();
 var shows=[["Author Spotlight","The flagship interview, twice a day.","Genevieve Wales"],["First Pages & The Morning Shelf","Opening chapters, headlines and reading lists.","Joy Rachel"],["Live Reading","A passage read aloud by its author.","Samuel Mercy"],["Book Discussion","Loving arguments about books that stay with us.","Samuel Mercy"],["The Genre Hour","Memoir, finance, science fiction, biography, mystery and travel in turn.","All hosts"],["The Long Conversation","Craft, publishing and the life behind the book.","All hosts"]];
 return pageHero("Shows & Schedule","Around the clock,<br><em>around the shelf.</em>","Ten programmes a day, a different genre in focus, and confirmed guests named as soon as sessions are booked. All times in your local time.",'<a href="#/">Home</a> / Shows')+
 '<section class="section"><div class="wrap"><div class="tabs" role="tablist" aria-label="Choose a day" id="dayTabs">'+DAYS.map(function(d,i){return '<button class="tab-btn" role="tab" data-day="'+i+'" aria-selected="'+(i===day)+'">'+d+(i===todayIndex()?" ·":"")+'</button>'}).join("")+'</div>'+
 '<h2 id="scheduleTitle" style="margin-bottom:8px">'+DAYS[day]+' — '+esc(FOCUS[day])+' in focus</h2><p class="small" style="margin-bottom:22px">Programme titles may change for special sessions. Guests appear once confirmed.</p><div id="scheduleList">'+scheduleList(day)+'</div></div></section>'+
 '<section class="section band"><div class="wrap">'+head("The programmes","Shows on BookVoice FM")+'<div class="grid3">'+shows.map(function(s){return '<a class="card" href="#/podcasts"><h3>'+s[0]+'</h3><p class="small" style="margin:8px 0">'+s[1]+'</p><span class="tag">'+s[2]+'</span><span class="more" style="display:block">Hear episodes →</span></a>'}).join("")+'</div></div></section>'+newsletter();
};

PAGES.podcasts=function(){
 var cats=["All","Author Interviews","Book Reviews","Writing Advice","Story Readings"];
 /* Four real Library titles (finance, memoir, travel and mystery), shown
    with their existing covers and Amazon links. They are labelled as
    Library books, not as recorded interviews or podcast episodes. */
 var shelfBooks=["How to Be Financially F.R.E.E!","Mattie, Milo, and Me","Narrowboat Nomad","The Washashore"].map(libraryBookByTitle).filter(Boolean);
 /* The "Latest on the shelf" grid above held only placeholder author
    slots; it now shows four different verified Library titles (finance,
    memoir, travel and mystery), labelled as Library books. */
 var latestBooks=["Where's the Key to the Safe?","Glass Half Full","Green Tea and Gunsmoke: Travelling in Sri Lanka","The Nameless Dead"].map(libraryBookByTitle).filter(Boolean);
 return pageHero("Podcasts","Conversations<br><em>between the chapters.</em>","Every Author Spotlight, reading, review and craft hour, kept as a permanent replay. The Story Readings are real recordings you can play right now; the other episode slots are placeholders until confirmed sessions are published.",'<a href="#/">Home</a> / Podcasts')+
 '<section class="section"><div class="wrap">'+head("From the Library","Latest on the shelf","Library books to browse between episodes — these books are not recorded interviews.")+'<div class="grid4">'+latestBooks.map(libraryBookCard).join("")+'</div>'+
 '<div style="margin-top:52px">'+head("From the Library","Four books to explore","Library titles to browse between episodes — these books are not recorded interviews.")+'<div class="grid4">'+shelfBooks.map(libraryBookCard).join("")+'</div></div></div></section>'+
 '<section class="section band"><div class="wrap">'+head("Episode library","Browse by category")+
 '<div class="tabs" id="podTabs" role="tablist" aria-label="Episode categories">'+cats.map(function(c,i){return '<button class="tab-btn" role="tab" data-cat="'+esc(c)+'" aria-selected="'+(i===0)+'">'+esc(c)+'</button>'}).join("")+'</div>'+
 '<p class="track-note podcast-track-note" data-track-note="podcasts"></p>'+
 '<div id="episodeList">'+EPISODES.map(episodeRow).join("")+'</div><p class="status" data-episode-status role="status"></p>'+
 '<div class="grid2" style="margin-top:34px"><div class="card"><h3>Follow the podcast</h3><p class="small" style="margin:9px 0 16px">Streaming-platform links are added here at launch — we will not link to a feed that does not exist yet.</p><a class="btn btn-outline btn-sm" href="#/social">BookVoice FM everywhere</a></div><div class="card"><h3>Be an episode</h3><p class="small" style="margin:9px 0 16px">Your interview becomes a permanent episode with its own author page.</p><a class="btn btn-amber btn-sm" href="#/get-featured">Get Featured</a></div></div></div></section>';
};

PAGES.sessions=function(){
 var sessions=AUTHORS.slice(0,6);
 return pageHero("Sessions Archive","Every session,<br><em>recorded for you.</em>","Missed a meeting? Stream past Author Spotlight sessions, readings and roundtables on demand. Select any card to open the session player.",'<a href="#/">Home</a> / Sessions')+
 '<section class="section"><div class="wrap"><div class="grid3">'+sessions.map(function(a,i){return '<article class="card"><div class="video-frame" style="margin:0 0 18px;color:var(--cream)"><button class="play-btn" data-session="'+i+'" aria-label="Open the '+esc(a.genre)+' session player" style="width:62px;height:62px">▶</button></div><span class="tag">'+esc(a.genre)+'</span><h3 style="margin:11px 0 6px">'+esc(a.slot)+' session</h3><p class="small">Hosted by '+esc(a.host)+' · Placeholder recording slot.</p><p style="margin-top:14px"><button class="btn btn-ink btn-sm" data-session="'+i+'">Watch session</button> <a class="btn btn-outline btn-sm" href="#/author/'+a.id+'">Author page</a></p></article>'}).join("")+'</div></div></section>'+
 '<section class="section band"><div class="wrap">'+head("Past events","From the archive","Events are listed here after they happen, with their recordings — no invented history.")+
 '<div>'+["Author Spotlight sessions","Live readings","Book club discussions","Founder Series conversations","Seasonal specials"].map(function(e){return '<div class="slot"><time>Archive</time><div><h3>'+e+'</h3><p>Recordings appear here as sessions are confirmed and broadcast.</p></div><a class="btn btn-outline btn-sm" href="#/podcasts">Podcasts</a></div>'}).join("")+'</div></div></section>';
};

PAGES.authors=function(){
 return pageHero("Authors","The people<br><em>behind the books.</em>","Discover featured authors across our shelves — five in every category, each linking to their Amazon author page.",'<a href="#/">Home</a> / Authors')+
 '<section class="section"><div class="wrap"><div class="searchbar"><input type="search" id="authorSearch" placeholder="Search authors, books or categories…" aria-label="Search authors"></div>'+
 '<div class="tabs" id="authorGenres">'+["All"].concat(GENRES).map(function(g,i){return '<button class="tab-btn" data-genre="'+esc(g)+'" aria-pressed="'+(i===0)+'">'+esc(g)+'</button>'}).join("")+'</div>'+
 '<div class="grid4" id="authorGrid">'+FEATURED_AUTHORS.map(featuredAuthorCard).join("")+'</div><p class="status" id="authorStatus" role="status"></p></div></section>'+
 '<section class="section band"><div class="wrap">'+head("The reading list","What the studio is reading","The season shelf across finance, memoir, biography, travel, science fiction and mystery.",'<a class="btn btn-outline" href="#/book-club">Book Club</a>')+
 '<div class="grid4">'+FEATURED_AUTHORS.slice(2,6).map(featuredAuthorCard).join("")+'</div></div></section>'+
 ctaBand("Your page is waiting","A permanent author page, a replay, a library place and the As Heard on BookVoice FM badge.","Submit your book","submit");
};

PAGES.author=function(id){
 var a=AUTHORS.filter(function(x){return x.id===id})[0]||AUTHORS[0];
 var related=AUTHORS.filter(function(x){return x.id!==a.id}).slice(0,3);
 var nn=nowAndNext();
 return pageHero("Author Spotlight · "+a.genre,esc(a.slot),esc(a.blurb),'<a href="#/">Home</a> / <a href="#/authors">Authors</a> / '+esc(a.slot))+
 '<section class="section"><div class="wrap"><div class="grid2" style="align-items:start"><div style="max-width:420px">'+cover(a,"Author Spotlight · "+a.genre)+
 '<div class="badge-art" style="margin-top:20px"><p class="small" style="color:#a9b8ca;letter-spacing:.14em;text-transform:uppercase;font-weight:800">Featured author badge</p><div class="freq">88.3</div><p style="font-family:var(--serif);font-size:1.25rem">As Heard on BookVoice FM</p><p class="small" style="color:#a9b8ca;margin-top:8px">Issued to the author for their book, website and press kit.</p></div></div>'+
 '<div><span class="tag amber">Placeholder author page</span><h2 style="margin:16px 0 10px">'+esc(a.title)+'</h2><p class="lede">'+esc(a.blurb)+'</p>'+
 '<div class="card" style="margin:26px 0"><div class="slot" style="border:0;padding:8px 0"><time>Session</time><div><h3>Author Spotlight</h3><p>Date and time appear on confirmation · your local time</p></div><span class="slot-host">'+esc(a.host)+'</span></div>'+
 '<div class="slot" style="border:0;padding:8px 0"><time>Genre</time><div><h3>'+esc(a.genre)+'</h3><p>One of the shelves BookVoice FM champions</p></div><a class="btn btn-outline btn-sm" href="#/library">Library</a></div></div>'+
 '<div class="player-band" style="border-radius:18px;padding:6px 24px"><div class="player" style="grid-template-columns:auto 1fr"><button class="play-btn" data-placeholder-play aria-label="Preview player for this author session" style="width:64px;height:64px">▶</button><div><span class="onair">Session replay · preview</span><div class="now-title" style="font-size:1.3rem">'+esc(a.slot)+' interview</div><div class="now-meta">The recording plays here after broadcast.</div><div class="wave" data-wave-static aria-hidden="true"></div><p class="small" data-placeholder-status role="status" style="color:#a9b8ca;margin-top:8px"></p></div></div></div>'+
 '<div style="display:flex;gap:11px;flex-wrap:wrap;margin-top:24px"><a class="btn btn-amber" href="#/library">Get the book — library</a><a class="btn btn-outline" href="#/editorial">Editorial feature</a><a class="btn btn-outline" href="#/social">Follow BookVoice FM</a></div>'+
 '<p class="small" style="margin-top:16px">Retailer and library links are added with the confirmed title. We never link to a book that is not the guest\'s own.</p>'+
 '<h3 style="margin:34px 0 12px">In this conversation</h3><ul class="ticklist"><li>How the book began, and what changed along the way</li><li>A passage chosen and read aloud by the author</li><li>Craft, research and the readers it was written for</li><li>What the author is writing next</li></ul></div></div></div></section>'+
 '<section class="section band"><div class="wrap">'+head("Keep listening","Related author pages")+'<div class="grid3">'+related.map(authorCard).join("")+'</div>'+
 '<p style="margin-top:28px"><a class="btn btn-ink" href="#/authors">← Back to all authors</a> <a class="btn btn-amber" href="#/submit">Could this page be yours?</a></p></div></section>';
};

PAGES.books=function(){
 var tabs=["Books of the Month","Trending","Staff Picks","New Releases","Faith & Spirit"];
 return pageHero("Books","Collections from<br><em>the BookVoice shelf.</em>","Book of the month, trending titles, staff picks and new releases — every book links straight to its Amazon page.",'<a href="#/">Home</a> / Books')+
 '<section class="section"><div class="wrap"><div class="tabs" id="bookTabs" role="tablist" aria-label="Book collections">'+tabs.map(function(t,i){return '<button class="tab-btn" role="tab" data-collection="'+i+'" aria-selected="'+(i===0)+'">'+esc(t)+'</button>'}).join("")+'</div>'+
 '<h2 id="collectionTitle" style="margin-bottom:8px">Books of the Month</h2><p class="lede" id="collectionText" style="margin-bottom:28px"></p><div class="grid4" id="collectionGrid"></div></div></section>'+
 '<section class="section band"><div class="wrap grid2"><div class="card"><span class="tag amber">Book of the week</span><h3 style="margin:13px 0 8px">Chosen from this week\'s sessions</h3><p class="small">The weekly pick is named after the session airs, with the replay beside it.</p><p style="margin-top:16px"><a class="btn btn-outline btn-sm" href="#/podcasts">Hear the sessions</a></p></div>'+
 '<div class="card"><span class="tag">For authors</span><h3 style="margin:13px 0 8px">How books reach these collections</h3><p class="small">Featured authors are shelved automatically; collections are chosen by the hosts, not sold.</p><p style="margin-top:16px"><a class="btn btn-amber btn-sm" href="#/get-featured">Get Featured</a></p></div></div></section>';
};

PAGES.library=function(){
 var articles=[["How an Author Spotlight is prepared","Questions, themes and the hour before the microphone opens.","get-featured"],["What a good book trailer does in 30 seconds","Hook, captions and the cut for silent scrolling.","services/book-trailers"],["Audiobooks: author-narrated or cast?","An honest guide to the first production decision.","services/audiobook-production"],["Covers at thumbnail size","The two-second test every cover has to pass.","services/cover-redesign"]];
 return pageHero("Author Library","Search the shelf.<br><em>Join it.</em>","Browse the shelves by category — every book links straight to its Amazon page — plus craft articles from the studio.",'<a href="#/">Home</a> / Library')+
 '<section class="section"><div class="wrap"><div class="searchbar"><input type="search" id="librarySearch" placeholder="Search titles, authors or categories…" aria-label="Search the library"><a class="btn btn-amber" href="#/publish">Publish your book free</a></div>'+
 '<div class="tabs" id="libraryGenres">'+["All"].concat(LIBRARY_CATEGORIES).map(function(g,i){return '<button class="tab-btn" data-genre="'+esc(g)+'" aria-pressed="'+(i===0)+'">'+esc(g)+'</button>'}).join("")+'</div>'+
 '<div class="grid4" id="libraryGrid">'+LIBRARY_BOOKS.map(libraryBookCard).join("")+librarySlots().map(authorCard).join("")+'</div><p class="status" id="libraryStatus" role="status"></p></div></section>'+
 '<section class="section band"><div class="wrap">'+head("From the studio","Articles & craft notes")+'<div class="grid2">'+articles.map(function(a){return '<a class="card" href="#/'+a[2]+'"><h3>'+a[0]+'</h3><p class="small" style="margin-top:8px">'+a[1]+'</p><span class="more">Read →</span></a>'}).join("")+'</div></div></section>';
};

PAGES["book-club"]=function(){
 return pageHero("Book Club","A book read together<br><em>becomes a conversation.</em>","One pick at a time, discussion prompts from the hosts, and a recorded session at the end of the month. Everyone is welcome at this table.",'<a href="#/">Home</a> / Book Club')+
 '<section class="section"><div class="wrap"><div class="grid2" style="align-items:center"><div style="max-width:360px">'+cover(AUTHORS[0],"Current club pick")+'</div><div><p class="kicker">Current pick</p><h2>Title to be announced</h2><p class="lede" style="margin-top:14px">The club pick is chosen from confirmed Author Spotlight books and announced with reading dates, prompts and the author session. No phantom picks, no stale dates.</p><div style="display:flex;gap:11px;flex-wrap:wrap;margin-top:24px"><a class="btn btn-amber" href="#/community">Join the discussion</a><a class="btn btn-outline" href="#/author/'+AUTHORS[0].id+'">Author page</a></div></div></div></div></section>'+
 '<section class="section band"><div class="wrap">'+head("The reading list","What the club is reading next")+'<div class="grid4">'+AUTHORS.slice(0,4).map(authorCard).join("")+'</div></div></section>'+
 '<section class="section"><div class="wrap grid2"><div><p class="kicker">Discussion prompts</p><h2>Questions we bring to every pick</h2></div><div>'+[["The opening","What did the first chapter promise — and did the book keep it?"],["The turn","Where did your sympathy move, and what moved it?"],["The craft","Which scene could only this author have written?"],["The shelf","Who should read this next, and what would you warn them about?"]].map(function(p){return '<details><summary>'+p[0]+'</summary><p>'+p[1]+'</p></details>'}).join("")+'</div></div></section>'+newsletter();
};

PAGES.community=function(){
 var topics=[["Memoir readers","The lives we cannot stop thinking about, and why."],["Science fiction futures","AI, climate and the tomorrows worth arguing over."],["Mystery & suspense","Clues we missed and endings that earned it."],["Writers at work","Craft, querying, covers and keeping going."]];
 return pageHero("Community","Readers, writers<br><em>and the listening room.</em>","Discussion topics, the listeners\' poll, upcoming events and a direct line to the studio.",'<a href="#/">Home</a> / Community')+
 '<section class="section"><div class="wrap">'+head("Discussions","Conversations in progress")+'<div class="grid2">'+topics.map(function(t){return '<a class="card" href="#/live"><h3>'+t[0]+'</h3><p class="small" style="margin-top:8px">'+t[1]+'</p><span class="more">Join in the listening room →</span></a>'}).join("")+'</div></div></section>'+
 '<section class="section band"><div class="wrap grid2" style="align-items:start"><div class="card"><p class="kicker">Listeners\' poll</p><h3 style="font-size:1.6rem;margin-bottom:8px">Which shelf should get the next special?</h3><p class="small" style="margin-bottom:20px">Preview poll: your vote is shown instantly and stays in your browser. We do not invent vote counts.</p><div id="poll">'+GENRES.slice(0,4).map(function(g){return '<button class="poll-opt" data-poll="'+esc(g)+'"><span><b>'+esc(g)+'</b><b data-poll-pct></b></span></button>'}).join("")+'</div><p class="status" id="pollStatus" role="status"></p></div>'+
 '<div><div class="card" style="margin-bottom:18px"><h3>Upcoming events</h3><div style="margin-top:14px">'+[["Author Spotlight sessions","Twice daily — see the schedule for your local time.","shows"],["Book club session","At the end of each pick, recorded for the archive.","book-club"],["Seasonal special","Author services with seasonal offers — ask for details.","seasonal"]].map(function(e){return '<div class="slot" style="grid-template-columns:1fr auto"><div><h3>'+e[0]+'</h3><p>'+e[1]+'</p></div><a class="btn btn-outline btn-sm" href="#/'+e[2]+'">Open</a></div>'}).join("")+'</div></div>'+
 '<a class="card" href="#/book-club"><span class="tag amber">Book club pick</span><h3 style="margin:12px 0 7px">This month at the club</h3><p class="small">The current pick, prompts and reading list.</p><span class="more">Book Club →</span></a></div></div></section>'+
 '<section class="section"><div class="wrap grid2" style="align-items:start"><div><p class="kicker">Audience feedback</p><h2>Tell the studio what you heard</h2><p class="lede" style="margin-top:14px">A session that stayed with you, a genre you want more of, a book we should know about. The form composes an email in your own mail app.</p></div>'+
 '<form class="panel" data-mailform data-subject="BookVoice FM community feedback"><div class="fields">'+field("Your name *","Name",'required autocomplete="name"')+field("Email","Email",'type="email" autocomplete="email"')+areaField("Your message *","Message",'required placeholder="I loved… / Please feature…"')+'</div><button class="btn btn-amber" type="submit" style="width:100%;margin-top:18px">Compose feedback email</button><p class="status" role="status"></p></form></div></section>';
};

PAGES.founders=function(){
 return pageHero("Founder Series","Ideas with a voice.<br><em>Ventures with a story.</em>","Entrepreneurs, publishers and builders of meaningful companies, interviewed with the same care we give a novelist — because every venture has a plot.",'<a href="#/">Home</a> / Founder Series')+
 '<section class="section"><div class="wrap"><div class="video-frame" style="color:var(--cream)"><div><button class="play-btn" data-session="1" aria-label="Open the featured founder session" style="margin:0 auto 16px">▶</button><h3>Featured founder conversation</h3><p class="small" style="color:#a9b8ca;margin-top:8px">Placeholder session slot · opens the session player</p></div></div>'+
 '<div class="grid3" style="margin-top:26px">'+[["The builder's perspective","Decisions, false starts and the work behind a meaningful venture."],["Books that built businesses","The titles founders actually reread — and the ones they wrote."],["Mission on air","Nonprofits and institutions telling the story behind the numbers."]].map(function(c){return '<div class="card"><h3>'+c[0]+'</h3><p class="small" style="margin-top:8px">'+c[1]+'</p></div>'}).join("")+'</div></div></section>'+
 '<section class="section band"><div class="wrap grid2" style="align-items:start"><div><p class="kicker">Request a conversation</p><h2>Bring your venture to the microphone</h2><p class="lede" style="margin-top:14px">Tell us what you are building and who it serves. Michael J. Helm reviews every request personally.</p></div>'+
 '<form class="panel" data-mailform data-subject="Founder Series conversation request"><div class="fields">'+field("Your name *","Name",'required autocomplete="name"')+field("Email *","Email",'type="email" required autocomplete="email"')+field("Company / organisation *","Organisation",'required')+field("Website","Website",'type="url" placeholder="https://…"')+areaField("The story behind the venture *","Message",'required')+'</div><button class="btn btn-amber" type="submit" style="width:100%;margin-top:18px">Request a conversation</button><p class="status" role="status"></p></form></div></section>';
};

PAGES.organisations=function(){
 return pageHero("For Organisations","Your mission,<br><em>on literary airwaves.</em>","Publishers, nonprofits, institutions, associations and reading communities — interviewed on the same station as our authors, with the same editorial standards.",'<a href="#/">Home</a> / For Organisations')+
 '<section class="section"><div class="wrap">'+head("Formats","Ways to be heard")+'<div class="grid3">'+[["Organisation Spotlight","A founder, director or spokesperson in a hosted long-form interview."],["Catalogue & campaign series","A season of sessions built around a list, report or reading campaign."],["Broadcast partnership","Co-branded programming, sponsored segments and events with reporting."]].map(function(c){return '<div class="card"><h3>'+c[0]+'</h3><p class="small" style="margin-top:9px">'+c[1]+'</p></div>'}).join("")+'</div></div></section>'+
 '<section class="section band"><div class="wrap">'+head("The process","Four steps, no guesswork")+'<div class="steps">'+[["Send your details","Your organisation, your audience and the story you want told."],["Confirm the format","Slot, host, themes and any costs agreed in writing, in your time zone."],["Record remotely","A relaxed, professionally hosted conversation. No studio required."],["Broadcast & replay","On 88.3 FM worldwide, then permanent in the sessions archive."]].map(function(s){return '<article class="step"><h3>'+s[0]+'</h3><p>'+s[1]+'</p></article>'}).join("")+'</div>'+
 '<div class="grid2" style="margin-top:26px"><div class="card"><h3 style="margin-bottom:16px">Editorial standards</h3><ul class="ticklist"><li>Themes agreed in advance; nothing published without approval</li><li>Honest numbers only — see our Verify Us page</li><li>Sponsored segments labelled as sponsored</li><li>One official email: '+SUPPORT+'</li></ul></div>'+
 '<div class="card"><h3 style="margin-bottom:16px">What you receive</h3><ul class="ticklist"><li>Broadcast and permanent replay page</li><li>Announcement artwork and social clips</li><li>Newsletter placement around your date</li><li>Plain-language reporting afterwards</li></ul></div></div></div></section>'+
 '<section class="section"><div class="wrap grid2" style="align-items:start"><div><p class="kicker">Start a conversation</p><h2>Tell us about your organisation</h2><p class="lede" style="margin-top:14px">The form composes an email to '+SUPPORT+' in your own mail app.</p></div>'+
 '<form class="panel" data-mailform data-subject="Organisation spotlight inquiry"><div class="fields">'+field("Your name *","Name",'required autocomplete="name"')+field("Email *","Email",'type="email" required autocomplete="email"')+field("Organisation *","Organisation",'required')+selectField("Format","Format",["Organisation Spotlight","Catalogue / campaign series","Broadcast partnership","Not sure yet"])+areaField("What would you like to bring to air? *","Message",'required')+'</div><button class="btn btn-amber" type="submit" style="width:100%;margin-top:18px">Compose inquiry email</button><p class="status" role="status"></p></form></div></section>';
};

PAGES.services=function(arg){
 return pageHero("Author Services","More than an interview.<br><em>We help the work go further.</em>","Production, promotion and creative adaptation from the studio behind the broadcast. No published price list and no invented packages — tell us about the book and we will quote in writing.",'<a href="#/">Home</a> / Services')+
 '<section class="section"><div class="wrap"><nav class="anchor-nav" aria-label="Services on this page">'+SERVICES.map(function(s){return '<a href="#/services/'+s.id+'">'+esc(s.name)+'</a>'}).join("")+'</nav>'+
 SERVICES.map(function(s,i){
  return '<article class="service-section" id="svc-'+s.id+'"><div class="grid2" style="align-items:start"><div><span class="service-num">'+String(i+1).padStart(2,"0")+' · BookVoice FM studio</span><h2 style="margin:12px 0">'+esc(s.name)+'</h2><p class="lede">'+esc(s.long)+'</p>'+
  (s.process?'<h3 style="margin:24px 0 12px">The adaptation process</h3><ul class="ticklist">'+s.process.map(function(p){return "<li>"+esc(p)+"</li>"}).join("")+"</ul>":"")+
  '<p style="margin-top:24px"><a class="btn btn-amber btn-sm" href="#/services/ask-'+s.id+'">Ask about '+esc(s.name)+'</a></p></div>'+
  '<div class="card"><h3 style="margin-bottom:16px">What is included</h3><ul class="ticklist">'+s.points.map(function(p){return "<li>"+esc(p)+"</li>"}).join("")+'</ul></div></div></article>';
 }).join("")+
 '<div class="grid3" style="margin:44px 0">'+[["One studio, one conversation","Your interview, audiobook, trailer and publicity planned together, not bought in pieces."],["Written quotes","Scope, timing and cost agreed in writing before work begins."],["A broadcaster's eye","We know what makes listeners look for a book afterwards — because we watch them do it."]].map(function(c){return '<div class="card"><h3>'+c[0]+'</h3><p class="small" style="margin-top:8px">'+c[1]+'</p></div>'}).join("")+'</div>'+
 '<div class="grid2" style="align-items:start" id="serviceForm"><div><p class="kicker">Get started</p><h2>Tell us about the project</h2><p class="lede" style="margin-top:14px">Choose a service, add the book, and the form composes an email to '+SUPPORT+' in your own mail app.</p></div>'+
 '<form class="panel" data-mailform data-subject="BookVoice FM service inquiry"><div class="fields">'+field("Your name *","Name",'required autocomplete="name"')+field("Email *","Email",'type="email" required autocomplete="email"')+field("Book title","Book title")+
 selectField("Service","Service",SERVICES.map(function(s){return s.name}),false,(function(){var m=SERVICES.filter(function(s){return arg==="ask-"+s.id||arg===s.id})[0];return m?m.name:SERVICES[0].name})())+
 field("Link to the book","Link",'type="url" placeholder="https://…"',true)+areaField("What would you like to do? *","Message",'required')+'</div><button class="btn btn-amber" type="submit" style="width:100%;margin-top:18px">Compose inquiry email</button><p class="status" role="status"></p></form></div>'+
 '</div></section>';
};

PAGES["get-featured"]=function(){
 return pageHero("Get Featured","Your book,<br><em>in your own voice.</em>","The Author Spotlight: a prepared, hosted conversation broadcast worldwide at 88.3 FM, kept as a permanent replay, with your own author page and badge.",'<a href="#/">Home</a> / Get Featured')+
 '<section class="section"><div class="wrap">'+head("What you will get","A feature, not a mention")+'<div class="grid3">'+[["Live interview","A dedicated hosted session about your book, craft and literary journey."],["Worldwide broadcast","On the 24/7 BookVoice FM stream at 88.3 FM, in your readers' time zones."],["Your own author page","Cover, blurb, replay player and book links — permanently."],["Podcast episode","Your session joins the episode library and the archive rotation."],["Library shelf place","Shelved by genre where listeners browse between broadcasts."],["The badge","As Heard on BookVoice FM, for your cover, website and press kit."]].map(function(c){return '<div class="card"><h3>'+c[0]+'</h3><p class="small" style="margin-top:8px">'+c[1]+'</p></div>'}).join("")+'</div></div></section>'+
 '<section class="section band"><div class="wrap">'+head("Hear the format","Sample session players","Placeholder slots — the players carry confirmed sessions as they are published.")+EPISODES.slice(0,3).map(episodeRow).join("")+'<p class="status" data-episode-status role="status"></p></div></section>'+
 '<section class="section"><div class="wrap">'+head("The process","Six steps, start to shelf")+'<div class="steps six">'+[["Apply","The Submit Your Book form: you, the book, the story behind it."],["Review","Michael J. Helm reads every submission and replies personally."],["Plan","Format, host, themes, timing and any costs — in writing."],["Prepare","Announcement artwork and the questions' themes in advance."],["Record","Virtually, relaxed, with production and engineering covered."],["Broadcast & live on","On air, in the archive, on your page and on the shelf."]].map(function(s){return '<article class="step"><h3>'+s[0]+'</h3><p>'+s[1]+'</p></article>'}).join("")+'</div>'+
 '<div class="grid2" style="margin-top:30px;align-items:start"><div class="badge-art"><p class="small" style="color:#a9b8ca;letter-spacing:.14em;text-transform:uppercase;font-weight:800">Featured author</p><div class="freq">88.3 FM</div><p style="font-family:var(--serif);font-size:1.35rem">As Heard on BookVoice FM</p><p class="small" style="color:#a9b8ca;margin-top:9px">See it in place on any author page.</p><p style="margin-top:16px"><a class="btn btn-ghost btn-sm" href="#/author/memoir-slot">View a sample author page</a></p></div>'+
 '<div class="card"><h3 style="margin-bottom:16px">Our promises</h3><ul class="ticklist"><li>Prepared questions; themes agreed in advance</li><li>Your time zone, your schedule</li><li>Edited, levelled audio before broadcast</li><li>Honest numbers — never invented audiences</li><li>Everything, including any fee, in writing first</li></ul></div></div></div></section>'+
 '<section class="section band"><div class="wrap grid2" style="align-items:start"><div><p class="kicker">About the contribution</p><h2>What a fee supports</h2><p class="lede" style="margin-top:14px">BookVoice FM covers virtual hosting, production, engineering and network distribution. Authors may be asked for a small contribution toward regional promotion. There is no price on this page because the amount depends on the session — it is always explained in writing before you agree, and payment instructions only ever come from '+SUPPORT+'.</p></div>'+
 '<div class="card"><h3 style="margin-bottom:16px">A contribution may support</h3><ul class="ticklist"><li>Production coordination and technical support</li><li>Announcement artwork and promotional design</li><li>Content preparation and editing</li><li>Feature presentation and regional promotion</li><li>Archive, library and badge materials</li></ul></div></div></section>'+
 '<section class="section"><div class="wrap grid2"><div><p class="kicker">Questions</p><h2>Before you apply</h2><p style="margin-top:24px"><a class="btn btn-amber" href="#/submit">Submit your book</a></p></div><div>'+faqHtml(FAQS)+'</div></div></section>';
};

PAGES.submit=function(){
 return pageHero("Submit Your Book","Tell us about<br><em>your book.</em>","A few honest lines beat a long pitch. In this preview the application composes an email in your own mail app, addressed to "+SUPPORT+" — you press send, so you always know exactly what was shared.",'<a href="#/">Home</a> / <a href="#/get-featured">Get Featured</a> / Submit')+
 '<section class="section"><div class="wrap grid2" style="align-items:start;grid-template-columns:.7fr 1.3fr" id="submitCols"><div><div class="card" style="background:var(--ink);color:var(--cream);border:0"><h3>Prefer plain email?</h3><p class="small" style="color:#a9b8ca;margin:10px 0">Show Organizer Michael J. Helm and the BookVoice FM team read every submission.</p><a href="mailto:'+SUPPORT+'" style="color:#f0ba5e;font-weight:800;display:inline-block;padding:8px 0">'+SUPPORT+'</a><p class="small" style="color:#a9b8ca;margin-top:10px">BookVoice FM · 88.3 FM · Streaming worldwide · Est. 2024</p></div>'+
 '<div class="card" style="margin-top:18px"><h3 style="margin-bottom:14px">What happens next</h3><ul class="ticklist"><li>Michael reviews your submission personally</li><li>Format, host and timing proposed in writing</li><li>Any contribution explained before you agree</li></ul></div></div>'+
 '<form class="panel" data-mailform data-subject="Author Spotlight application — BookVoice FM">'+
 '<fieldset><legend>1 · About you</legend><div class="fields">'+field("Your name *","Name",'required autocomplete="name"')+field("Email *","Email",'type="email" required autocomplete="email"')+field("Country / city","Location")+field("Your time zone *","Time zone",'required placeholder="e.g. London (GMT), New York (ET)"')+selectField("I am applying as","Applying as",["An author","An organisation or publisher"],true)+'</div></fieldset>'+
 '<fieldset><legend>2 · About the book</legend><div class="fields">'+field("Book or catalogue title *","Book title",'required')+selectField("Genre","Genre",GENRES.concat(["Biography & Autobiography","Another genre"]))+field("Link to the book","Link",'type="url" placeholder="https://…"',true)+
 selectField("I am interested in","Interested in",["Author Spotlight interview","Live reading","Audiobook production","Book trailer","Cover redesign","Author publicity / social media marketing","Book-to-screen adaptation","Manuscript or publishing support","Organisation / publisher spotlight"],true)+
 '<div class="field full"><label>The story behind the book *<textarea name="About the book" id="descField" required maxlength="1200" placeholder="What is it about, why did you write it, and who should read it?" style="margin-top:7px"></textarea></label><p class="small" id="descCount">0 / 1200 characters</p></div></div></fieldset>'+
 '<fieldset><legend>3 · Cover &amp; consent</legend><div class="fields"><div class="field full"><label>Cover image (attach it to the email this form composes)<input type="file" id="coverFile" accept="image/*" style="margin-top:7px"></label><p class="small" id="coverNote">This preview cannot upload files — choose the cover here as a reminder, then attach it in your mail app.</p></div>'+
 '<div class="field full"><label style="display:flex;gap:11px;align-items:flex-start;font-weight:600"><input type="checkbox" name="Consent" value="Yes — BookVoice FM may contact me about this submission" required style="width:22px;height:22px;flex:none"> I confirm this is my book (or I represent it) and BookVoice FM may contact me about this submission. *</label></div></div></fieldset>'+
 '<button class="btn btn-amber" type="submit" style="width:100%">Compose my application email</button><p class="status" role="status"></p></form></div></section>';
};

PAGES.seasonal=function(arg){
 var m=new Date().getMonth();
 var season=m===11?"December":m===0?"New Year":m<3?"Winter":m<6?"Spring":m<9?"Summer":"Autumn";
 return pageHero("Seasonal Special","The "+season+" shelf,<br><em>open for authors.</em>","Seasonal offers across BookVoice FM author services. We do not print a discount we have not agreed with you — ask about a service and the seasonal terms come back in writing.",'<a href="#/">Home</a> / Seasonal Special')+
 '<section class="section"><div class="wrap"><div class="grid3">'+SERVICES.slice(0,6).map(function(s){return '<article class="card"><span class="tag amber">'+season+' offer</span><h3 style="margin:13px 0 8px">'+esc(s.name)+'</h3><p class="small">'+esc(s.short)+'</p><p style="margin-top:17px"><a class="btn btn-amber btn-sm" href="#/seasonal/'+s.id+'">Ask for seasonal details</a></p></article>'}).join("")+'</div>'+
 '<div class="grid2" style="margin-top:40px;align-items:start" id="seasonalForm"><div><p class="kicker">Seasonal inquiry</p><h2>Ask for the details</h2><p class="lede" style="margin-top:14px">The service you chose is preselected. The form composes an email to '+SUPPORT+'.</p></div>'+
 '<form class="panel" data-mailform data-subject="BookVoice FM seasonal special inquiry"><div class="fields">'+field("Your name *","Name",'required autocomplete="name"')+field("Email *","Email",'type="email" required autocomplete="email"')+
 selectField("Service","Service",SERVICES.map(function(s){return s.name}),false,(function(){var x=SERVICES.filter(function(s){return s.id===arg})[0];return x?x.name:SERVICES[0].name})())+
 field("Book title","Book title")+areaField("What would you like to do this season? *","Message",'required')+'</div><button class="btn btn-amber" type="submit" style="width:100%;margin-top:18px">Compose inquiry email</button><p class="status" role="status"></p></form></div></div></section>'+
 '<section class="section band"><div class="wrap grid2"><div><p class="kicker">Questions</p><h2>Seasonal, explained</h2></div><div>'+faqHtml([["Why is there no percentage on this page?","Because seasonal terms depend on the service and the book. Ask, and the exact offer comes back in writing before you commit to anything."],["Can I combine services?","Yes — an interview with an audiobook or trailer is the most common pairing, planned as one campaign."],["When does the season end?","Offers are confirmed per inquiry, in writing, with their dates. No countdown pressure and no stale banners."]].concat(FAQS.slice(3,5)))+'</div></div></section>';
};

PAGES.awards=function(){
 return pageHero("Awards & Recognition","Celebrating stories.<br><em>Honoring voices.</em>","Recognition chosen by the hosts from featured sessions — announced only when it is real. The slots below are ready for the books that earn them.",'<a href="#/">Home</a> / Awards')+
 '<section class="section"><div class="wrap"><div class="grid2" style="align-items:center"><div class="badge-art" style="padding:44px"><p class="small" style="color:#a9b8ca;letter-spacing:.14em;text-transform:uppercase;font-weight:800">Featured recognition</p><div class="freq" style="font-size:3rem">88.3</div><p style="font-family:var(--serif);font-size:1.5rem">BookVoice FM Literary Recognition</p><p class="small" style="color:#a9b8ca;margin-top:10px">Recipient to be announced with their session.</p></div>'+
 '<div><p class="kicker">How recognition works</p><h2>Chosen on air, not sold</h2><ul class="ticklist" style="margin-top:20px"><li>Drawn from confirmed Author Spotlight sessions</li><li>Chosen by the hosts and Show Organizer Michael J. Helm</li><li>Announced with the replay, so listeners can judge for themselves</li><li>Never a paid title, never an invented winner</li></ul><p style="margin-top:24px"><a class="btn btn-amber" href="#/get-featured">Be featured first</a></p></div></div></div></section>'+
 '<section class="section band"><div class="wrap">'+head("Past recognitions","The honours shelf","Placeholder slots by genre, replaced as recognitions are announced.")+'<div class="grid3">'+GENRES.map(function(g,i){return '<a class="card" href="#/author/'+AUTHORS[i%AUTHORS.length].id+'"><span class="tag">'+esc(g)+'</span><h3 style="margin:12px 0 7px">Recognition slot</h3><p class="small">Book and author appear here with their session replay.</p><span class="more">Author pages →</span></a>'}).join("")+'</div></div></section>';
};

PAGES.editorial=function(){
 var a=AUTHORS[0];
 return pageHero("Editorial Feature · Magazine","Inside the book,<br><em>beyond the interview.</em>","Our long-form editorial features: the synopsis, the author in their own words, and the life around the book. This is the first feature slot, laid out and ready.",'<a href="#/">Home</a> / <a href="#/library">Library</a> / Editorial Feature')+
 '<section class="section"><div class="wrap"><nav class="anchor-nav" aria-label="Feature contents"><a href="#/editorial/synopsis">Synopsis</a><a href="#/editorial/words">In the author\'s words</a><a href="#/editorial/profile">Author profile</a><a href="#/author/'+a.id+'">Session &amp; replay</a></nav>'+
 '<div class="grid2" style="align-items:start"><div style="max-width:400px">'+cover(a,"Editorial feature")+'<div class="card" style="margin-top:18px"><h3 style="margin-bottom:12px">Feature details</h3><p class="small">Genre · '+esc(a.genre)+'<br>Host · '+esc(a.host)+'<br>Session · Author Spotlight, 88.3 FM<br>Status · Placeholder feature slot</p><p style="margin-top:15px"><a class="btn btn-amber btn-sm" href="#/author/'+a.id+'">Open the author page</a></p></div></div>'+
 '<div class="prose"><span class="tag amber">Placeholder feature</span><h2 id="ed-synopsis">The synopsis</h2><p>When the featured book is confirmed, this is where its story is told properly — not the back-cover paragraph, but the version our hosts read before the session: what happens, what it costs the people inside it, and the question the book refuses to put down.</p><p>Editorial features are chosen from Author Spotlight sessions that deserve more room than a broadcast allows.</p>'+
 '<h2 id="ed-words">In the author\'s words</h2><p>A short piece written by the author for BookVoice FM readers — the scene that started the book, the research that changed it, or the letter they would send their first reader. We publish the author\'s actual words, never a quote we composed for them.</p>'+
 '<h2 id="ed-profile">Author profile</h2><p>Biography, previous books, and where to find the author afterwards, with links the author has approved. The profile sits beside the session replay so a reader can go from page to voice in one step.</p>'+
 '<p style="margin-top:26px"><a class="btn btn-ink" href="#/submit">Propose your book for a feature</a></p></div></div></div></section>';
};

PAGES.about=function(){
 return grandHero("About BookVoice FM","Where the page<br><em>finds its voice.</em>","Established in 2024, BookVoice FM is an independent literary media and broadcasting platform at 88.3 FM, streaming worldwide — author interviews, live readings, book discussions, and the craft and care that surround them.",'<a href="#/">Home</a> / About',["Est. 2024","88.3 FM · Worldwide","Independent"])+
 '<section class="section"><div class="wrap manifesto"><div class="manifesto-aside"><p class="kicker">Our story</p><h2>A small station<br><em>with a long shelf.</em></h2><p class="aside-note">Books are conversations that happen to be bound. We simply give the conversation a microphone, a quiet room, and all the time it deserves.</p><div class="shelf-words">'+["Finance","Memoir","Biography","Travel","Science Fiction","Mystery · Crime · Suspense"].map(function(g){return "<span>"+g+"</span>"}).join("")+'</div></div>'+
 '<article class="speech">'+
 '<p>Every book begins twice. Once in silence, when its author sits alone with a first sentence and no guarantee that anyone will ever read the second; and once again in company, when a reader opens it and the voice inside the pages is finally answered. BookVoice FM exists for that second beginning — the moment a book stops being an object on a shelf and becomes a person, speaking.</p>'+
 '<p>We were founded in 2024 out of a simple, stubborn frustration: serious books by working authors were being given ninety seconds of attention, if they were given anything at all. A life’s research, a decade of memory, a world built sentence by sentence — hurried past between louder things. So we built the opposite of hurry. Prepared questions. Unhurried conversations. Recordings made carefully and kept permanently, so that the author who speaks today can still be found, and heard, long after the broadcast day has ended.</p>'+
 '<div class="ornament" aria-hidden="true">◆</div>'+
 '<p class="pull">“A book is not finished when it is printed. It is finished, again and again, <b>each time a reader hears the person who wrote it.</b>”</p>'+
 '<p>Our shelves are the ones we love most — finance and memoir, biography and travel, science fiction, and mystery, crime and suspense — and our programmes follow the books wherever they lead: the flagship Author Spotlight interview, live readings in the author’s own voice, book discussions, podcasts, a sessions archive and a book club. Around the broadcast stands the studio: Proofreading and Editorial, the Book Trailer and Book Cover Design, audiobook production, publicity, social media marketing, adaptation and publishing support — everything a book needs to be heard, seen and remembered.</p>'+
 '<p>And through it all, one line we will not cross. BookVoice FM is a broadcaster, not a publisher, literary agent or retailer. That independence is not a limitation; it is the whole point. Our shelves, our collections and our recognition are never a funnel for a publishing package, our numbers are only ever the ones we can show you, and everything — including any cost — is agreed in writing before a microphone opens. One station, one official address, '+SUPPORT+', and a promise as old as reading itself: give us your story, and we will take it seriously.</p>'+
 '<p class="signoff">With gratitude to every author who trusts us with a book,<b>Michael J. Helm</b><span>Show Organizer · BookVoice FM 88.3</span></p>'+
 '</article></div></section>'+
 '<section class="section tight" style="padding-top:0"><div class="wrap"><figure class="about-art"><img src="assets/images/media-generation-bookvoice-studio-0-3dbff96d-619e-4584-8bba-0fc4b6ee6fff.webp" alt="Illustration of an open book whose pages rise into golden sound waves beneath a studio microphone, with headphones and stacked books beside it" loading="lazy"><figcaption>The studio between the shelves — where ink becomes air.</figcaption></figure></div></section>'+
 '<section class="section darkband"><div class="wrap">'+head("The people behind the dial","Organized by Michael.<br>Hosted by readers.")+
 '<article class="organizer-card"><div style="display:flex;gap:30px;flex-wrap:wrap;align-items:center"><div class="mono" aria-hidden="true">MH</div><div style="flex:1;min-width:240px"><span class="tag amber">Show Organizer</span><h3 style="font-size:2.2rem;margin:12px 0 9px">Michael J. Helm</h3><p style="color:#c2cfe0;max-width:66ch">Michael organizes BookVoice FM’s Author Spotlight programming — the person who reads your application, plans your session, agrees everything with you in writing, and makes sure the microphone is ready when you are. If a book reaches our airwaves, it has passed through his hands first.</p></div><a class="btn btn-amber" href="#/contact">Write to the show</a></div></article>'+
 '<section class="other-organizers" aria-labelledby="otherOrganizersTitle"><div class="other-organizers-head"><div class="ornament" aria-hidden="true">◆</div><p class="kicker">Alongside Michael</p><h2 id="otherOrganizersTitle">Meet Our <em>Co-Hosts</em></h2><p class="lede">Genevieve Wales, Samuel Mercy and Joy Rachel — the hosts behind Author Spotlight, live readings and genre hours, the morning shelf and reading lists.</p></div><div class="grid3">'+HOSTS.map(function(h){return '<article class="host-card">'+(h.photo?'<img class="host-photo" src="'+h.photo+'" alt="'+esc(h.photoAlt||h.name)+'" width="'+(h.photoW||1165)+'" height="'+(h.photoH||1350)+'"'+(h.photoPos?' style="object-position:'+h.photoPos+'"':'')+' loading="lazy">':'<div class="mono" style="background:'+h.color+';color:#fff;width:78px;height:78px;font-size:1.5rem;margin-bottom:18px" aria-hidden="true">'+h.initials+'</div>')+'<span class="tag amber">'+esc(h.role)+'</span><h3 style="font-size:1.5rem;margin:11px 0 8px">'+esc(h.name)+'</h3><p class="small" style="color:#a9b8ca">'+esc(h.bio)+'</p><p style="margin-top:15px"><a class="btn btn-ghost btn-sm" href="#/shows">Hear the shows</a></p></article>'}).join("")+'</div></section>'+
 '<section class="organizers" aria-labelledby="organizersTitle"><div class="other-organizers-head"><div class="ornament" aria-hidden="true">◆</div><h2 id="organizersTitle">Meet Our <em>Organizers</em></h2></div><div class="organizer-grid">'+["Precious Earnshaw","Ezekiel Damilare","Ezekiel Babajide","Ezekiel Daniel","Diana Haywood","Maryann C. Wells","Aurora Charlotte","Goic Nelson","Goic Space Networks","Mila Vance","Genevieve D. Cowells","Malia J. Chan","Jewel H. Walton","Janet Wale","Genevieve Wales","Kelcie Rafferty","Freda G. Lopez","Tim L. Douglas","Garret Cody","Bradley Luke","Aveline Hawcroft","Daniel Roland","Fatim Joy"].map(function(n){var w=n.replace(/\./g,"").split(" ");var ini=w[0].charAt(0)+w[w.length-1].charAt(0);return '<article class="organizer-mini"><div class="mono" aria-hidden="true">'+ini+'</div><h3>'+esc(n)+'</h3></article>'}).join("")+'</div></section></div></section>'+
 '<section class="section"><div class="wrap"><div class="ornament" aria-hidden="true">◆</div><div class="grid2"><div class="creed"><h3>What we <em>do</em></h3><ul class="ticklist"><li>Author interviews and live readings</li><li>Podcasts, sessions archive and a book club</li><li>Proofreading, Editorial, Book Trailer and Book Cover Design</li><li>Audiobooks, publicity and publishing support</li><li>Organisation and founder spotlights</li></ul></div>'+
 '<div class="creed"><h3>What we <em>do not do</em></h3><ul class="ticklist crosslist"><li>Publish, print or sell books</li><li>Act as a literary agent</li><li>Invent audiences, awards or testimonials</li><li>Ask for payment from any other email</li></ul><p style="margin-top:20px"><a class="btn btn-outline btn-sm" href="#/verify">Verify BookVoice FM</a></p></div></div></div></section>'+newsletter();
};

PAGES.verify=function(){
 return pageHero("About & Facts","Verify us<br><em>before you trust us.</em>","Who BookVoice FM is, what you can count for yourself, and how to check that a message really came from this station.",'<a href="#/">Home</a> / <a href="#/about">About</a> / Verify Us')+
 '<section class="section"><div class="wrap"><div class="grid3">'+
 '<a class="card" href="#/authors"><h3 style="font-size:2rem">'+AUTHORS.length+'</h3><p class="small">Author pages in this preview — count them in the directory.</p><span class="more">Authors →</span></a>'+
 '<a class="card" href="#/podcasts"><h3 style="font-size:2rem">'+EPISODES.length+'</h3><p class="small">Episode slots in the podcast library, by category.</p><span class="more">Podcasts →</span></a>'+
 '<a class="card" href="#/shows"><h3 style="font-size:2rem">70</h3><p class="small">Programmes a week — ten a day, seven days, all listed.</p><span class="more">Schedule →</span></a></div>'+
 '<p class="small" style="margin-top:16px">These are counts you can verify on this site right now. We do not publish listener, country or interview totals we cannot show you.</p></div></section>'+
 '<section class="section band"><div class="wrap grid2" style="align-items:start"><div><p class="kicker">Identity, in plain answers</p><h2>Who is BookVoice FM?</h2></div><div>'+faqHtml([
  ["What is BookVoice FM?","An independent literary media and broadcasting platform, established 2024, at 88.3 FM streaming worldwide. Author interviews, live readings, book discussions and author services."],
  ["Who runs the shows?","Michael J. Helm is the Show Organizer. Hosts include Genevieve Wales, Samuel Mercy and Joy Rachel."],
  ["Is BookVoice FM a publisher?","No. We do not publish or print books, sell publishing contracts, or act as a literary agent or retailer."],
  ["What is the official email?","support@bookvoicefm.com — the only address that sends session confirmations or payment instructions."],
  ["Where else is BookVoice FM?","TikTok @bookvoice.fm, Instagram @bookvoicefm and WhatsApp +44 7577 028905."]
 ])+'</div></div></section>'+
 '<section class="section"><div class="wrap">'+head("Anti-impersonation","Four checks before you reply or pay")+'<div class="steps">'+[["Check the address","Official mail comes from support@bookvoicefm.com — read the whole address, not the display name."],["Check the writing","Costs and session details are always agreed in writing before anything is due."],["Check with us","Forward anything doubtful to support@bookvoicefm.com and we will confirm it."],["Never rush","No genuine BookVoice FM offer expires in an hour or asks for gift cards."]].map(function(s){return '<article class="step"><h3>'+s[0]+'</h3><p>'+s[1]+'</p></article>'}).join("")+'</div>'+
 '<p style="margin-top:28px"><a class="btn btn-amber" href="#/contact">Contact the real BookVoice FM</a></p></div></section>';
};

PAGES.contact=function(){
 var wa=SOCIALS.filter(function(x){return x.key==="whatsapp"})[0];
 return grandHero("Contact","Write to the studio.<br><em>A person reads it.</em>","Submissions, sessions, services, partnerships — or simply checking that a message really came from us. Every letter that reaches BookVoice FM is read by a human being, and answered like one.",'<a href="#/">Home</a> / Contact',["88.3 FM","Streaming worldwide","Est. 2024"],"contact-hero")+
 '<section class="section"><div class="wrap">'+
 '<div class="grid2" style="margin-bottom:22px">'+
 '<a class="contact-card email" href="mailto:'+SUPPORT+'"><span class="tag amber">Official email</span><h3>The studio door</h3><p class="big">'+SUPPORT+'</p><p class="small" style="color:#b9c6d8;margin-top:14px">The only address that sends session confirmations or payment instructions.<br>Show Organizer: Michael J. Helm · 88.3 FM, streaming worldwide</p><span class="more" style="color:var(--amber2)">Write to us →</span></a>'+
 '<a class="contact-card whatsapp" '+socialAttrs(wa)+'>'+socialIcon(wa)+'<h3>WhatsApp</h3><p class="big">+44 7577 028905</p><p class="small" style="margin-top:14px">For a quicker word with the station — your book, your session, your question, in your own time zone.</p><span class="more">Message us ↗</span></a></div>'+
 '<div class="grid2" style="align-items:start">'+
 '<form class="panel contact-form" data-mailform data-subject-field="Subject" data-subject="Message to BookVoice FM"><p class="kicker">A letter to BookVoice FM</p><h3>Tell us about <em>the book.</em></h3><p class="small" style="margin-bottom:22px">Or the session, the service, the partnership — whatever brought you to the shelf.</p><div class="fields">'+field("Your name *","Name",'required autocomplete="name"')+field("Email *","Email",'type="email" required autocomplete="email"')+field("Subject *","Subject",'required',true)+areaField("Message *","Message",'required')+'</div><p class="small" style="margin:16px 0">Submitting opens your mail app with this message addressed to '+SUPPORT+'. Nothing is uploaded or stored by this page.</p><button class="btn btn-amber" type="submit" style="width:100%">Compose email</button><p class="status" role="status"></p></form>'+
 '<div class="contact-side"><figure class="about-art"><img src="assets/images/media-generation-bookvoice-studio-0-3dbff96d-619e-4584-8bba-0fc4b6ee6fff.webp" alt="Illustration of an open book whose pages rise into golden sound waves beneath a studio microphone, with headphones and stacked books beside it" loading="lazy" style="aspect-ratio:16/10"><figcaption>Prepared questions. Unhurried conversations.</figcaption></figure>'+
 '<div class="grid2" style="gap:14px"><a class="card" href="#/submit"><h3>Authors</h3><p class="small" style="margin-top:7px">The application is faster than email.</p><span class="more">Submit →</span></a><a class="card" href="#/organisations"><h3>Organisations</h3><p class="small" style="margin-top:7px">Formats, process and inquiry form.</p><span class="more">Open →</span></a></div>'+
 '<div class="creed" style="padding:26px"><h3 style="font-size:1.3rem">Check it is <em>really us</em></h3><p class="small">Official mail comes from '+SUPPORT+' — read the whole address, not the display name. Anything doubtful, forward it to us and we will confirm it before you reply or pay.</p><p style="margin-top:16px"><a class="btn btn-outline btn-sm" href="#/verify">Verify BookVoice FM</a></p></div></div>'+
 '</div></div></section>'+
 '<section class="section band"><div class="wrap contact-socials">'+head("Social media","Follow BookVoice FM","TikTok, Instagram and WhatsApp (+44 7577 028905) are confirmed.",'<a class="btn btn-outline btn-sm" href="#/social">All our channels</a>')+socialCards()+'</div></section>';
};

PAGES.publish=function(){
 return pageHero("Publish Free · Author Sign-in","Your book on the shelf,<br><em>for as long as the shelf stands.</em>","Featured authors will publish their book to the BookVoice FM library free, checked by our team before it appears. The account screens below are a labelled preview — no account is created yet.",'<a href="#/">Home</a> / Publish Free')+
 '<section class="section"><div class="wrap grid2" style="align-items:start"><div class="path dark"><span class="tag amber">Why publish here</span><h3>A permanent library place</h3><ul><li>Your book beside your interview and replay</li><li>Shelved by genre where listeners browse</li><li>Checked by our team before it appears</li><li>Free for featured authors</li></ul><a class="btn btn-amber" href="#/library">See the library</a></div>'+
 '<div class="card" style="padding:34px"><div class="tabs" id="authTabs" role="tablist" aria-label="Sign in or create account"><button class="tab-btn" role="tab" data-auth="signin" aria-selected="true">Sign in</button><button class="tab-btn" role="tab" data-auth="create" aria-selected="false">Create account</button></div>'+
 '<form id="authForm"><div class="fields" style="grid-template-columns:1fr"><div id="authName" hidden>'+field("Your name","Name",'autocomplete="name"',true)+'</div>'+field("Email","Email",'type="email" autocomplete="email" required',true)+field("Password","Password",'type="password" autocomplete="current-password" required',true)+'</div>'+
 '<button class="btn btn-amber" type="submit" style="width:100%;margin-top:18px" id="authBtn">Sign in (preview)</button><p class="status" id="authStatus" role="status"></p>'+
 '<p class="small">Preview only: accounts open with the live library. Until then, <a href="#/submit" style="font-weight:800">submit your book</a> and we will shelve it for you.</p></form></div></div></section>';
};

PAGES.social=function(){
 return pageHero("Social","BookVoice FM,<br><em>everywhere books are.</em>","The station, the shelves and the daily author love — in one place.",'<a href="#/">Home</a> / Social')+
 '<section class="section"><div class="wrap"><div class="social-list">'+
 socialListRows()+
 '<a href="#/live"><span>▶ Listen Live</span><span class="small">88.3 FM</span></a>'+
 '<a href="#/submit"><span>Submit your book</span><span class="small">Author Spotlight</span></a>'+
 '<div class="soon"><span>Spotify</span><span class="tag">At launch</span></div>'+
 '<div class="soon"><span>YouTube</span><span class="tag">At launch</span></div>'+
 '<div class="soon"><span>LinkedIn</span><span class="tag">At launch</span></div>'+
 '<a href="mailto:'+SUPPORT+'"><span>Email the studio</span><span class="small">'+SUPPORT+'</span></a>'+
 '</div></div></section>'+newsletter();
};

function legal(title,intro,sections){
 return function(){
  return pageHero("BookVoice FM · 88.3",title,intro,'<a href="#/">Home</a> / '+title.replace(/<[^>]+>/g,""))+
  '<section class="section"><div class="wrap"><div class="prose">'+sections.map(function(s){return "<h2>"+s[0]+"</h2><p>"+s[1]+"</p>"}).join("")+
  '<h2>Contact</h2><p>Questions about this page: <a href="mailto:'+SUPPORT+'" style="font-weight:800">'+SUPPORT+'</a>. BookVoice FM, Show Organizer Michael J. Helm.</p></div></div></section>';
 };
}
PAGES.privacy=legal("Privacy","What this website collects, what it does not, and how submissions are handled.",[
 ["The short version","This preview website stores nothing about you. Forms compose an email in your own mail app; the poll, chat and player keep their state in your browser for the visit only."],
 ["Submissions and email","When you email BookVoice FM, we use your message to review your submission, plan sessions and reply to you. We do not sell author or listener details."],
 ["Broadcast materials","Covers, biographies and links are published only as agreed with the author or organisation, and can be corrected or removed on request."],
 ["Newsletter","The weekly letter is sent only to people who asked for it, and every issue explains how to leave."],
 ["Your rights","Write to support@bookvoicefm.com to see, correct or delete the details we hold about you."]
]);
PAGES.terms=legal("Terms","The plain-language terms for listening, submitting and being featured.",[
 ["Who we are","BookVoice FM is an independent literary media and broadcasting platform established in 2024. We are not a publisher, literary agent or retailer."],
 ["Submissions","Submitting a book does not guarantee a session. Formats, timing and any contribution are agreed in writing before recording."],
 ["Your work stays yours","Authors keep all rights in their books. BookVoice FM is licensed only to broadcast, archive and promote the sessions and materials agreed with you."],
 ["Services","Studio services are quoted in writing with scope and timing. No work begins, and nothing is due, before you agree."],
 ["Conduct","The listening room and community are for readers. Abuse, impersonation and spam are removed."]
]);
PAGES.disclaimer=function(){
 return pageHero("Important notice","Disclaimer","Who BookVoice FM is, how to check that a message really came from this station, and what we do — and do not — promise.",'<a href="#/">Home</a> / Disclaimer')+
 '<section class="section"><div class="wrap"><div class="prose">'+
 '<h2>An independent station</h2><p>BookVoice FM is an independent literary media and broadcasting platform, established in 2024 and streaming worldwide at 88.3 FM. We produce author interviews, live readings, book discussions and literary programming, and we offer author services alongside the broadcast. Show Organizer Michael J. Helm is responsible for the Author Spotlight programming.</p>'+
 '<p>We are not a publisher, a literary agent or a retailer. We do not print or publish books, sell publishing contracts, represent authors to publishers, or sell books ourselves. Nothing on this website should be read as an offer of publication, representation or retail distribution.</p>'+
 '<h2>Our official identity</h2><p>Before you reply to anyone who says they speak for BookVoice FM, check them against this list — it is the whole list:</p>'+
 '<div class="identity-card"><dl>'+
 '<div class="row"><dt>Website</dt><dd>bookvoicefm.com</dd></div>'+
 '<div class="row"><dt>Official email</dt><dd><a href="mailto:'+SUPPORT+'">'+SUPPORT+'</a></dd></div>'+
 '<div class="row"><dt>TikTok</dt><dd><a href="https://www.tiktok.com/@bookvoice.fm" target="_blank" rel="noopener noreferrer">@bookvoice.fm ↗</a></dd></div>'+
 '<div class="row"><dt>Instagram</dt><dd><a href="https://www.instagram.com/bookvoicefm" target="_blank" rel="noopener noreferrer">@bookvoicefm ↗</a></dd></div>'+
 '<div class="row"><dt>WhatsApp</dt><dd><a href="https://wa.me/447577028905" target="_blank" rel="noopener noreferrer">+44 7577 028905 ↗</a></dd></div>'+
 '</dl></div>'+
 '<p>Read the whole address, not just the display name. A look-alike domain, a free-mail address dressed up with our name, or a social account that is not listed above is not BookVoice FM, however convincing the logo looks.</p>'+
 '<h2>Fraud and impersonation</h2><p>People on our team, and partners we have authorized, may get in touch about an interview, a feature, an event or one of our author services. That is exactly why impersonation is worth guarding against: a stranger can copy our name, our hosts and even the wording of this page.</p>'+
 '<p>If a message claiming to represent BookVoice FM ever looks doubtful — or even if it does not — write to <a href="mailto:'+SUPPORT+'" style="font-weight:800">'+SUPPORT+'</a> and we will confirm whether it came from us before you reply, share information or pay anything. Confirm that the web address is <strong>bookvoicefm.com</strong> before you follow a link in any message. No genuine BookVoice FM offer expires within the hour, and we never ask for gift cards, passwords or bank logins. The <a href="#/verify" style="font-weight:800">Verify Us page</a> walks through the checks step by step.</p>'+
 '<h2>Payments</h2><p>BookVoice FM covers virtual hosting, production, engineering and network distribution for Author Spotlight sessions. Where an author is asked for a small contribution toward regional promotion, or where a studio service is quoted, the amount and exactly what it covers are agreed in writing first.</p>'+
 '<p>Pay only after written confirmation from our official email, '+SUPPORT+', and only using the payment instructions in that confirmation. If instructions arrive from any other address, or change at the last minute, stop and verify them with us at the official address before sending anything. We cannot recover money sent to an impersonator, which is why we would rather you checked twice.</p>'+
 '<h2>Editorial independence and interviews</h2><p>Guests, collections, recognition and book club picks are chosen by the station and its hosts. Sponsored segments are labelled as sponsored. Views expressed by authors and guests in interviews, readings and discussions are their own; a conversation about a book is not an endorsement of every claim inside it, and nothing broadcast here is financial, legal, medical or professional advice.</p>'+
 '<p>Submitting a book does not guarantee a session. Formats, timing and any contribution are agreed in writing before recording, and authors keep all rights in their work.</p>'+
 '<h2>No invented numbers, no sales guarantees</h2><p>BookVoice FM does not publish listener, country or sales figures it cannot show you, and placeholder slots on this preview website are labelled as placeholders. A feature is a serious conversation and a permanent shelf place — not a promise of sales, chart positions, reviews, publishing deals or screen adaptations. Anyone guaranteeing you those things in our name is not speaking for us.</p>'+
 '<h2>Third-party links and services</h2><p>Links to book retailers, social platforms and other websites belong to their owners. Their prices, availability, content and privacy practices are theirs to change, and a link from BookVoice FM is not a warranty of what you will find there. Check the address in your browser before entering payment or personal details anywhere, including here.</p>'+
 '<h2>Contact</h2><p>Questions about this disclaimer, or a message you want us to check: <a href="mailto:'+SUPPORT+'" style="font-weight:800">'+SUPPORT+'</a>, or use the <a href="#/contact" style="font-weight:800">Contact page</a>. BookVoice FM, Show Organizer Michael J. Helm.</p>'+
 '</div></div></section>';
};


/* One shared player for the whole site. It starts — and autoplays — on
   Joy Rachel's interview with Rosina Lippi about The Sweet Blue
   Distance. Roger Darnell's shelf interview and the Story Readings swap
   the track in the same <audio> element (which lives outside #app, so
   playback carries across navigation) only when a visitor taps them,
   and every player surface — hero console, Listen Live, bottom bar —
   follows, with a control to return to Rosina's interview. */
var playing=false;
var bvAudio=$("#bvAudio");
var autoplayArmed=false;
bvAudio.volume=.75;
var MAIN_TRACK={src:"assets/audio/rosina-lippi-sweet-blue-distance.mp3",title:"The Sweet Blue Distance",meta:"Rosina Lippi · Interviewed by Joy Rachel",bpTitle:"The Sweet Blue Distance — Rosina Lippi",bpMeta:"Rosina Lippi, interviewed by Joy Rachel",kicker:"88.3 FM · Joy Rachel",label:"The Sweet Blue Distance by Rosina Lippi, interviewed by Joy Rachel",durLabel:"30:26"};
var SHELF_TRACK={src:"assets/audio/roger-darnell-arc-of-the-poet.mp3",title:"Arc of the Poet",meta:"Roger Darnell · Interviewed by Joy Rachel",bpTitle:"Arc of the Poet — Roger Darnell",bpMeta:"Roger Darnell, interviewed by Joy Rachel",kicker:"88.3 FM · Joy Rachel",label:"Arc of the Poet by Roger Darnell, interviewed by Joy Rachel",durLabel:"29:53"};
var currentTrack=MAIN_TRACK;
function trackForEpisode(e){
 return {src:e.src,title:e.title,meta:e.writer+" · Read by "+e.reader,bpTitle:e.title+" — "+e.writer,bpMeta:"Story reading · Read by "+e.reader,kicker:"88.3 FM · Story Readings",label:e.title+" by "+e.writer+", read by "+e.reader,durLabel:e.dur};
}
function setTrack(t,play){
 if(currentTrack.src!==t.src){currentTrack=t;bvAudio.src=t.src;bvAudio.load()}
 if(play)playTrack();
 syncPlayer();
}
document.addEventListener("click",function(e){
 var b=e.target&&e.target.closest?e.target.closest("[data-main-play]"):null;
 if(b){autoplayArmed=false;setTrack(MAIN_TRACK,true);
  var st=$("[data-episode-status]"); if(st)st.textContent="“The Sweet Blue Distance” — Rosina Lippi, interviewed by Joy Rachel — is back in the player below.";}
});
function fmtTime(t){
 if(!isFinite(t)||t<0)t=0;
 var m=Math.floor(t/60),sec=Math.floor(t%60);
 return m+":"+String(sec).padStart(2,"0");
}
function syncPlayer(){
 playing=!bvAudio.paused&&!bvAudio.ended;
 var t=currentTrack;
 $$("[data-playtoggle],#bpPlay").forEach(function(b){b.textContent=playing?"❚❚":"▶";b.setAttribute("aria-pressed",playing);b.setAttribute("aria-label",(playing?"Pause":"Play")+" "+t.label)});
 $$("[data-wave]").forEach(function(w){w.classList.toggle("playing",playing)});
 $$("[data-track-state]").forEach(function(e){e.textContent=(playing?"Now playing":bvAudio.ended?"Finished":bvAudio.currentTime>0?"Paused":"Ready to play")+" · BookVoice FM 88.3"});
 $$("[data-track-title]").forEach(function(e){e.textContent=t.title});
 $$("[data-track-meta]").forEach(function(e){e.textContent=t.meta});
 $$("[data-track-region]").forEach(function(e){e.setAttribute("aria-label","BookVoice FM player — "+t.label)});
 $$("[data-seek]").forEach(function(r){r.setAttribute("aria-label","Seek in "+t.label)});
 var bt=$("#bpTitle"),bm=$("#bpMeta"),bk=$("#bpKicker");
 if(bt)bt.textContent=t.bpTitle; if(bm)bm.textContent=t.bpMeta; if(bk)bk.textContent=t.kicker;
 var br=$("#bpReturn");
 if(br){var showReturn=t.src!==MAIN_TRACK.src; br.hidden=!showReturn; document.body.classList.toggle("has-bp-return",showReturn)}
 $$("[data-track-note]").forEach(function(e){
  if(e._trackKey===t.src)return; e._trackKey=t.src;
  if(t.src===MAIN_TRACK.src){
   e.innerHTML=e.getAttribute("data-track-note")==="home"?'Hear Joy Rachel interview Rosina Lippi about <em>The Sweet Blue Distance</em> — pause or play it at any time, and it keeps playing as you browse. <a href="#/live">Open the Listen Live page</a>':"";
  }else{
   e.innerHTML=(t.src===SHELF_TRACK.src?"Roger Darnell's interview is in the player: ":"A story reading is in the player: ")+'<em>'+esc(t.title)+'</em>. <button type="button" class="track-return" data-main-play>Return to The Sweet Blue Distance interview</button>';
  }
 });
 $$("[data-episode]").forEach(function(b){
  var e=EPISODES[parseInt(b.getAttribute("data-episode"),10)];
  if(!e||!e.src)return;
  var active=t.src===e.src;
  b.textContent=active&&playing?"❚❚":"▶";
  b.setAttribute("aria-pressed",active&&playing);
  b.setAttribute("aria-label",(active&&playing?"Pause":"Play")+" "+e.title+" by "+e.writer+", read by "+e.reader);
  var row=b.closest(".episode"); if(row)row.classList.toggle("is-active",active);
 });
 $$("[data-shelf-episode]").forEach(function(b){
  var active=t.src===SHELF_TRACK.src;
  b.textContent=active&&playing?"\u275a\u275a":"\u25b6";
  b.setAttribute("aria-pressed",active&&playing);
  b.setAttribute("aria-label",(active&&playing?"Pause":"Play")+" "+SHELF_TRACK.label);
  var row=b.closest(".episode"); if(row)row.classList.toggle("is-active",active);
 });
 var dur=bvAudio.duration;
 $$("[data-time-cur]").forEach(function(e){e.textContent=fmtTime(bvAudio.currentTime)});
 if(isFinite(dur)&&dur>0){
  $$("[data-time-dur]").forEach(function(e){e.textContent=fmtTime(dur)});
  $$("[data-seek]").forEach(function(r){if(document.activeElement!==r)r.value=Math.round(bvAudio.currentTime/dur*1000)});
 }else{
  $$("[data-time-dur]").forEach(function(e){e.textContent=t.durLabel});
 }
}
function playTrack(){
 var pr;
 try{pr=bvAudio.play()}catch(e){pr=null}
 if(pr&&pr.catch)pr.catch(function(){syncPlayer()});
 return pr;
}
function toggleTrack(){
 autoplayArmed=false;
 if(bvAudio.paused||bvAudio.ended){
  if(bvAudio.ended)bvAudio.currentTime=0;
  playTrack();
 }else bvAudio.pause();
 syncPlayer();
}
/* Pause the radio player when the visitor clicks into the embedded video. */
window.addEventListener("blur",function(){
 setTimeout(function(){
  var el=document.activeElement;
  if(el&&el.tagName==="IFRAME"){autoplayArmed=false;bvAudio.pause()}
 },0);
});
/* Autoplay on entry. Browsers that block sound before the visitor has
   interacted leave the player honestly paused and ready; the first
   tap or click anywhere on the page (dismissing the entry notice,
   following a link, and so on) then starts the interview. Player and
   placeholder controls are excluded, so a deliberate pause, seek or
   placeholder tap is never overridden. */
function attemptAutoplay(){
 var pr;
 try{pr=bvAudio.play()}catch(e){autoplayArmed=true;syncPlayer();return}
 if(pr&&pr.catch)pr.catch(function(){autoplayArmed=true;syncPlayer()});
 syncPlayer();
}
document.addEventListener("click",function(e){
 if(!autoplayArmed)return;
 var t=e.target;
 if(t&&t.closest&&t.closest("[data-playtoggle],#bpPlay,[data-seek],[data-volume],[data-placeholder-play],[data-episode],[data-shelf-episode],[data-main-play]"))return;
 autoplayArmed=false;
 playTrack();
});
["play","pause","ended","timeupdate","loadedmetadata","durationchange","seeked"].forEach(function(ev){bvAudio.addEventListener(ev,syncPlayer)});
bvAudio.addEventListener("error",function(){
 var bp=$("#bpMeta"); if(bp)bp.textContent="This audio could not be loaded.";
 syncPlayer();
});
function updatePlayer(){
 var nn=nowAndNext();
 var diff=Math.max(0,nn.nextDate-new Date());
 var h=Math.floor(diff/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
 var pad=function(n){return String(n).padStart(2,"0")};
 [["#cdH",h],["#cdM",m],["#cdS",s]].forEach(function(p){var e=$(p[0]);if(e)e.textContent=pad(p[1])});
 $$("[data-cd]").forEach(function(e){e.textContent=pad(e.getAttribute("data-cd")==="h"?h:e.getAttribute("data-cd")==="m"?m:s)});
}
function bindCommon(){
 $$("[data-wave],[data-wave-static]").forEach(function(w){
  if(!w.children.length){var html="";for(var i=0;i<42;i++){html+='<span style="height:'+(8+Math.abs(Math.sin(i*1.7))*26)+'px;animation-delay:'+(i*0.05)+'s"></span>'}w.innerHTML=html}
  if(w.hasAttribute("data-wave"))w.classList.toggle("playing",playing);
 });
 $$("[data-playtoggle]").forEach(function(b){if(b._bound)return;b._bound=1;b.addEventListener("click",toggleTrack)});
 $$("[data-seek]").forEach(function(r){if(r._bound)return;r._bound=1;r.addEventListener("input",function(){
  var dur=bvAudio.duration;
  if(isFinite(dur)&&dur>0){bvAudio.currentTime=r.value/1000*dur;$$("[data-time-cur]").forEach(function(e){e.textContent=fmtTime(bvAudio.currentTime)})}
 });r.addEventListener("change",function(){r.blur();syncPlayer()})});
 $$("[data-volume]").forEach(function(v){
  v.value=Math.round(bvAudio.volume*100);
  var out=v.parentElement.querySelector("[data-volume-out]"); if(out)out.textContent=v.value+"%";
  if(v._bound)return;v._bound=1;
  v.addEventListener("input",function(){
   bvAudio.volume=v.value/100;
   $$("[data-volume]").forEach(function(o){o.value=v.value;var t=o.parentElement.querySelector("[data-volume-out]");if(t)t.textContent=v.value+"%"});
  });
 });
 $$("[data-placeholder-play]").forEach(function(b){if(b._bound)return;b._bound=1;b.addEventListener("click",function(){
  var box=b.closest(".player,.video-frame"),st=box?box.querySelector("[data-placeholder-status]"):null;
  if(st)st.textContent="This session has not been published yet.";
 })});
 $$("[data-shelf-episode]").forEach(function(b){if(b._bound)return;b._bound=1;b.addEventListener("click",function(){
  autoplayArmed=false;
  if(currentTrack.src===SHELF_TRACK.src)toggleTrack();else setTrack(SHELF_TRACK,true);
  var st=$("[data-episode-status]");
  if(st)st.textContent="\u201cArc of the Poet\u201d by Roger Darnell, interviewed by Joy Rachel \u2014 in the player below. Pause, play or seek there; it keeps playing as you browse.";
  syncPlayer();
 })});
 $$("[data-episode]").forEach(function(b){if(b._bound)return;b._bound=1;b.addEventListener("click",function(){
  var e=EPISODES[parseInt(b.getAttribute("data-episode"),10)];
  var st=$("[data-episode-status]");
  if(e&&e.src){
   autoplayArmed=false;
   if(currentTrack.src===e.src)toggleTrack();else setTrack(trackForEpisode(e),true);
   if(st)st.textContent="“"+e.title+"” by "+e.writer+", read by "+e.reader+" — in the player below. Pause, play or seek there; it keeps playing as you browse.";
   syncPlayer();
   return;
  }
  if(st) st.textContent="Preview player: “"+e.title+"” plays here once the confirmed session is published.";
 })});
 $$("[data-session]").forEach(function(b){if(b._bound)return;b._bound=1;b.addEventListener("click",function(){openSession(parseInt(b.getAttribute("data-session"),10)||0)})});
 $$("form[data-mailform]").forEach(function(f){if(f._bound)return;f._bound=1;
  f.addEventListener("submit",function(ev){
   ev.preventDefault();
   var lines=[],subject=f.getAttribute("data-subject")||"Message to BookVoice FM";
   $$("[name]",f).forEach(function(el){
    if(el.type==="checkbox"&&!el.checked)return;
    if(el.name==="Subject"&&el.value)subject=el.value;
    if(el.value)lines.push(el.name+": "+el.value);
   });
   var url="mailto:"+SUPPORT+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(lines.join("\n\n")+"\n\n— Sent from the BookVoice FM website");
   var st=$(".status",f);
   if(st)st.innerHTML='Your email is composed. <a href="'+url+'" style="font-weight:850;text-underline-offset:3px">Open it in your mail app</a> if it did not open automatically.';
   window.location.href=url;
  });
 });
}
function openSession(i){
 var a=AUTHORS[i%AUTHORS.length];
 $("#modalRoot").innerHTML='<div class="modal-back" id="modalBack"><div class="modal" role="dialog" aria-modal="true" aria-label="Session player"><div style="display:flex;justify-content:space-between;gap:16px;align-items:start"><div><span class="tag amber">'+esc(a.genre)+' session</span><h2 style="margin-top:12px">'+esc(a.slot)+'</h2><p class="small" style="color:#a9b8ca;margin-top:7px">Hosted by '+esc(a.host)+' · Placeholder recording slot</p></div><button class="icon-btn" id="modalClose" aria-label="Close session player">✕</button></div>'+
 '<div class="video-frame"><div><button class="play-btn" data-placeholder-play aria-label="Play the session preview" style="margin:0 auto 15px">▶</button><p style="font-family:var(--serif);font-size:1.2rem">The recording plays here after broadcast</p><p class="small" style="color:#a9b8ca;margin-top:7px">Placeholder recording slot</p><p class="small" data-placeholder-status role="status" style="color:#a9b8ca;margin-top:8px"></p></div></div>'+
 '<p style="color:#b9c6d8">'+esc(a.blurb)+'</p><div style="display:flex;gap:11px;flex-wrap:wrap;margin-top:22px"><a class="btn btn-amber btn-sm" href="#/author/'+a.id+'" id="modalAuthor">Author page</a></div></div></div>';
 bindCommon();
 var close=function(){$("#modalRoot").innerHTML=""};
 $("#modalClose").addEventListener("click",close);
 $("#modalBack").addEventListener("click",function(e){if(e.target.id==="modalBack")close()});
 $$("#modalRoot a").forEach(function(a2){a2.addEventListener("click",close)});
 $("#modalClose").focus();
}
function setupFilter(searchId,tabsId,gridId,statusId,initialGenre){
 var search=$(searchId),grid=$(gridId); if(!grid)return;
 var genre=GENRES.indexOf(initialGenre)>-1?initialGenre:"All";
 $$("button",$(tabsId)).forEach(function(x){x.setAttribute("aria-pressed",x.getAttribute("data-genre")===genre)});
 function apply(){
  var q=(search?search.value:"").toLowerCase();
  var list=FEATURED_AUTHORS.filter(function(a){
   return (genre==="All"||a.genre===genre)&&(!q||(a.name+" "+a.title+" "+a.genre).toLowerCase().indexOf(q)>-1);
  });
  grid.innerHTML=list.length?list.map(featuredAuthorCard).join(""):'<div class="card" style="grid-column:1/-1"><h3>Nothing on this shelf yet</h3><p class="small" style="margin-top:8px">Try another genre — or be the first confirmed book here.</p><p style="margin-top:15px"><a class="btn btn-amber btn-sm" href="#/submit">Submit your book</a></p></div>';
  var st=$(statusId); if(st)st.textContent=list.length+" of "+FEATURED_AUTHORS.length+" featured authors shown.";
 }
 if(search)search.addEventListener("input",apply);
 $$("button",$(tabsId)).forEach(function(b){b.addEventListener("click",function(){
  genre=b.getAttribute("data-genre");
  $$("button",$(tabsId)).forEach(function(x){x.setAttribute("aria-pressed",x===b)});
  apply();
 })});
 apply();
}
function setupLibrary(initialGenre){
 var search=$("#librarySearch"),grid=$("#libraryGrid"); if(!grid)return;
 var genre=LIBRARY_CATEGORIES.indexOf(initialGenre)>-1?initialGenre:"All";
 $$("button",$("#libraryGenres")).forEach(function(x){x.setAttribute("aria-pressed",x.getAttribute("data-genre")===genre)});
 function apply(){
  var q=(search?search.value:"").toLowerCase();
  var books=LIBRARY_BOOKS.filter(function(b){
   return (genre==="All"||b.cats.indexOf(genre)>-1)&&(!q||(b.title+" "+b.author+" "+b.cats.join(" ")).toLowerCase().indexOf(q)>-1);
  });
  var slots=librarySlots().filter(function(a){
   return (genre==="All"||a.genre===genre)&&(!q||(a.slot+" "+a.title+" "+a.genre+" "+a.host).toLowerCase().indexOf(q)>-1);
  });
  grid.innerHTML=(books.length||slots.length)?books.map(libraryBookCard).join("")+slots.map(authorCard).join(""):'<div class="card" style="grid-column:1/-1"><h3>Nothing on this shelf yet</h3><p class="small" style="margin-top:8px">Try another category — or be the first confirmed book here.</p><p style="margin-top:15px"><a class="btn btn-amber btn-sm" href="#/submit">Submit your book</a></p></div>';
  var st=$("#libraryStatus");
  if(st)st.textContent=books.length+(books.length===1?" book":" books")+(slots.length?" and "+slots.length+" placeholder slot"+(slots.length===1?"":"s"):"")+" shown.";
 }
 if(search)search.addEventListener("input",apply);
 $$("button",$("#libraryGenres")).forEach(function(b){b.addEventListener("click",function(){
  genre=b.getAttribute("data-genre");
  $$("button",$("#libraryGenres")).forEach(function(x){x.setAttribute("aria-pressed",x===b)});
  apply();
 })});
 apply();
}
function bindPage(route,arg){
 if(route==="shows"){
  $$("#dayTabs button").forEach(function(b){b.addEventListener("click",function(){
   var d=parseInt(b.getAttribute("data-day"),10);
   $$("#dayTabs button").forEach(function(x){x.setAttribute("aria-selected",x===b)});
   $("#scheduleTitle").textContent=DAYS[d]+" — "+FOCUS[d]+" in focus";
   $("#scheduleList").innerHTML=scheduleList(d);
  })});
 }
 if(route==="podcasts"){
  $$("#podTabs button").forEach(function(b){b.addEventListener("click",function(){
   var c=b.getAttribute("data-cat");
   $$("#podTabs button").forEach(function(x){x.setAttribute("aria-selected",x===b)});
   var list=EPISODES.map(function(e,i){return {e:e,i:i}}).filter(function(x){return c==="All"||x.e.cat===c});
   $("#episodeList").innerHTML=list.map(function(x){return episodeRow(x.e,x.i)}).join("");
   bindCommon();
  })});
 }
 if(route==="books"){
  var cols=[
   ["Books of the Month","Two well-regarded titles our hosts keep returning to.",MONTH_BOOKS],
   ["Trending","The titles listeners return to between broadcasts.",["After Pearl","The Slow Road North","Expecting Sunshine: A Journey of Grief, Healing, and Pregnancy After Loss","The Laws of Wealth: Psychology and the secret to investing success"].map(libraryBookByTitle)],
   ["Staff Picks","Michael, Genevieve, Samuel and Joy each defend one shelf.",["The Portraitist","The Settler's Cookbook: A Memoir of Love, Migration and Food","The Veil Between Two Worlds: A Memoir of Silence, Loss, and Finding Home","Mattie, Milo, and Me"].map(libraryBookByTitle)],
   ["New Releases","Released the week of 7–13 December 2026.",NEW_RELEASE_BOOKS],
   ["Faith & Spirit","Faith, prayer and the spiritual life — books to return to.",FAITH_BOOKS]
  ];
  function show(i){
   $("#collectionTitle").textContent=cols[i][0];
   $("#collectionText").textContent=cols[i][1];
   $("#collectionGrid").innerHTML=cols[i][2].map(libraryBookCard).join("");
  }
  $$("#bookTabs button").forEach(function(b){b.addEventListener("click",function(){
   $$("#bookTabs button").forEach(function(x){x.setAttribute("aria-selected",x===b)});
   show(parseInt(b.getAttribute("data-collection"),10));
  })});
  show(0);
 }
 if(route==="authors")setupFilter("#authorSearch","#authorGenres","#authorGrid","#authorStatus",GENRES[parseInt(arg,10)]);
 if(route==="library")setupLibrary(GENRES[parseInt(arg,10)]);
 if(route==="live"){
  var f=$("#chatForm");
  if(f)f.addEventListener("submit",function(e){
   e.preventDefault();
   var name=$('[name="chatName"]',f).value,text=$('[name="chatText"]',f).value;
   var div=document.createElement("div");div.className="chat-msg";
   div.innerHTML="<b>"+esc(name)+"</b><br>"+esc(text);
   $("#chatLog").appendChild(div);
   $('[name="chatText"]',f).value="";
  });
 }
 if(route==="community"){
  $$("[data-poll]").forEach(function(b){b.addEventListener("click",function(){
   $$("[data-poll]").forEach(function(x){
    var old=$(".poll-bar",x); if(old)old.remove();
    $("[data-poll-pct]",x).textContent=x===b?"Your vote":"";
   });
   var bar=document.createElement("div");bar.className="poll-bar";bar.style.width="100%";b.insertBefore(bar,b.firstChild);
   $("#pollStatus").textContent="You chose "+b.getAttribute("data-poll")+". Preview poll — votes are counted for real at launch.";
  })});
 }
 if(route==="submit"){
  var d=$("#descField");
  if(d)d.addEventListener("input",function(){$("#descCount").textContent=d.value.length+" / 1200 characters"});
  var c=$("#coverFile");
  if(c)c.addEventListener("change",function(){if(c.files[0])$("#coverNote").textContent="Chosen: "+c.files[0].name+" — remember to attach it to the composed email."});
 }
 if(route==="publish"){
  $$("#authTabs button").forEach(function(b){b.addEventListener("click",function(){
   $$("#authTabs button").forEach(function(x){x.setAttribute("aria-selected",x===b)});
   var create=b.getAttribute("data-auth")==="create";
   $("#authName").hidden=!create;
   $("#authBtn").textContent=create?"Create account (preview)":"Sign in (preview)";
  })});
  $("#authForm").addEventListener("submit",function(e){
   e.preventDefault();
   $("#authStatus").textContent="Preview only — no account was created and nothing was sent. Accounts open with the live library; submit your book and we will shelve it for you.";
  });
 }
 if(route==="services"&&arg){
  var target=arg.indexOf("ask-")===0?$("#serviceForm"):document.getElementById("svc-"+arg);
  if(target)setTimeout(function(){target.scrollIntoView()},30);
 }
 if(route==="seasonal"&&arg){var sf=$("#seasonalForm");if(sf)setTimeout(function(){sf.scrollIntoView()},30)}
 if(route==="editorial"&&arg){var ed=document.getElementById("ed-"+arg);if(ed)setTimeout(function(){ed.scrollIntoView()},30)}
}
var NAVMAP={author:"authors",editorial:"library",submit:"services","get-featured":"services",organisations:"services","book-club":"community",founders:"community",seasonal:"services",awards:"books",verify:"about",publish:"library",social:"community",privacy:"about",terms:"about",disclaimer:"about"};
/* Navigation state lives in the page, never in the URL.
   The site is previewed inside a sandboxed panel whose origin is opaque:
   the browser rejects URL / history changes there, so links that only
   change location.hash silently do nothing and hashchange never fires.
   Every internal link is therefore intercepted below and routed here. */
function pathFromHash(){
 try{var h=location.hash||"";return h.indexOf("#/")===0?h.slice(2):""}catch(e){return ""}
}
var currentPath=pathFromHash();
function navigate(path){
 var next=String(path==null?"":path).replace(/^#?\/?/,"");
 var changed=next!==currentPath;
 currentPath=next;
 /* On a real http(s) host keep the address bar in step; in the preview
    panel (blob:/opaque origin) touching history throws, so skip it. */
 try{
  if(changed&&(location.protocol==="http:"||location.protocol==="https:"))
   history.pushState(null,"","#/"+currentPath);
 }catch(e){}
 render();
}
function render(){
 var raw=currentPath;
 var parts=raw.split("/"),route=parts[0]||"",arg=parts[1]||"";
 /* Sessions page hidden at Michael's request: not in the header or mobile
    navigation, the footer columns or sitemap, or any link or button, and a
    direct #/sessions address lands on Podcasts instead. PAGES.sessions
    above is kept exactly as it was; to bring the page back, remove this
    guard and restore its NAV, SITEMAP, footer and session-player entries. */
 if(route==="sessions"){
  currentPath="podcasts";raw=currentPath;parts=[raw];route="podcasts";arg="";
  try{
   if(location.protocol==="http:"||location.protocol==="https:")
    history.replaceState(null,"","#/podcasts");
  }catch(e){}
 }
 var fn=PAGES[route];
 if(!fn){
  $("#app").innerHTML=pageHero("BookVoice FM · 88.3","That shelf is empty.","The page you asked for is not in the library — but the whole station is one step away.")+'<section class="section"><div class="wrap"><div class="grid3">'+SITEMAP.slice(0,6).map(function(s){return '<a class="card" href="#/'+s[0]+'"><h3>'+s[1]+'</h3><span class="more">Open →</span></a>'}).join("")+'</div></div></section>';
 }else{
  $("#app").innerHTML=fn(arg);
 }
 var active=NAVMAP[route]||route;
 $$("#navLinks a").forEach(function(a){
  if(a.getAttribute("data-route")===active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
 });
 var label=(SITEMAP.filter(function(s){return s[0]===route})[0]||[,"Author Spotlight"])[1];
 document.title=(route?label+" · ":"")+"BookVoice FM 88.3 — Where Authors, Stories & Readers Connect";
 $("#navLinks").classList.remove("open");
 $("#menuBtn").setAttribute("aria-expanded","false");$("#menuBtn").setAttribute("aria-label","Open menu");$("#menuBtn").textContent="☰";
 if(!(route==="services"&&arg)&&!(route==="seasonal"&&arg)&&!(route==="editorial"&&arg)){
  try{window.scrollTo({top:0,left:0,behavior:"instant"})}catch(e){window.scrollTo(0,0)}
 }
 bindCommon();bindPage(route,arg);updatePlayer();syncPlayer();
}
/* Shell */
(function(){
 var m=new Date().getMonth();
 if(m===11)$("#announceText").textContent="Season's greetings from BookVoice FM — December author submissions are open.";
 else if(m===0)$("#announceText").textContent="A new year of stories at BookVoice FM — author submissions are open.";
 var items=[["Author Interviews","authors",1],["Listen Live","live"],["Audiobook Production","services/audiobook-production",1],["Podcasts","podcasts"],["Author Publicity","services/author-publicity",1],["Proofreading","services/proofreading",1],["Editorial","services/editorial-manuscript",1],["Book Trailer","services/book-trailers",1],["Book Cover Design","services/cover-redesign",1],["Library","library"]];
 /* Sliding headline strip: two identical halves so the loop is seamless.
    Every item duplicates the main navigation or services below it, so the
    moving strip itself is aria-hidden and out of the tab order (nothing
    sliding is ever a clipped or unreachable control); its items stay
    clickable by mouse and touch, and it pauses on hover or touch. */
 var tickerSet=function(hidden){
  return '<div class="ticker-set"'+(hidden?' aria-hidden="true"':"")+'>'+items.map(function(t){
   return '<a href="#/'+t[1]+'"'+(hidden?' tabindex="-1"':"")+'>'+esc(t[0])+"</a>";
  }).join("")+"</div>";
 };
 $("#ticker").innerHTML=tickerSet(true)+tickerSet(true)+tickerSet(true)+tickerSet(true);
 $("#navLinks").innerHTML=NAV.map(function(n){return '<a href="#/'+n[0]+'" data-route="'+n[0]+'">'+n[1]+'</a>'}).join("");
 $("#siteFooter").innerHTML='<div class="wrap"><div class="footer-grid">'+
 '<div><a class="footer-brand" href="#/" aria-label="BookVoice FM home"><span class="brand-mark"><img src="assets/images/bookvoice-fm-emblem-small.png" alt="" width="440" height="284" loading="lazy"></span><h3>BookVoice FM · 88.3</h3></a><p style="max-width:42ch">Where authors, stories &amp; readers connect. Independent literary media and broadcasting, established 2024, streaming worldwide.</p><p style="margin-top:15px"><a href="mailto:'+SUPPORT+'" style="color:#f0ba5e;font-weight:800;display:inline-block;padding:6px 0">'+SUPPORT+'</a></p><h3 style="margin-top:26px">Trust</h3><ul>'+[["about","About BookVoice FM"],["verify","About & Facts — Verify Us"],["contact","Contact"],["social","Social"],["privacy","Privacy"],["terms","Terms"],["disclaimer","Disclaimer"]].map(function(s){return '<li><a href="#/'+s[0]+'">'+s[1]+'</a></li>'}).join("")+'</ul></div>'+
 '<div><h3>Explore</h3><ul>'+[["live","Listen Live"],["shows","Shows & Schedule"],["podcasts","Podcasts"],["authors","Authors"],["books","Books"],["library","Library"],["community","Community"]].map(function(s){return '<li><a href="#/'+s[0]+'">'+s[1]+'</a></li>'}).join("")+'</ul></div>'+
 '<div><h3>Take part</h3><ul>'+[["get-featured","Get Featured"],["book-club","Book Club"],["founders","Founders"],["organisations","For Organisations"],["submit","Submit Your Book"],["services","Author Services"],["seasonal","Seasonal Special"],["publish","Publish Free"],["awards","Awards"],["editorial","Editorial Feature"]].map(function(s){return '<li><a href="#/'+s[0]+'">'+s[1]+'</a></li>'}).join("")+'</ul></div>'+
 '<div><h3>Connect</h3>'+footerSocials()+'</div></div>'+
 '<nav class="sitemap" aria-label="Sitemap — every page"><h3>Every page on BookVoice FM</h3><ul>'+SITEMAP.map(function(s){return '<li><a href="#/'+s[0]+'">'+s[1]+'</a></li>'}).join("")+'</ul></nav>'+
 '<div class="footer-bottom"><div><span class="footer-follow">Follow BookVoice FM</span>'+footerSocialRow()+'</div><div class="footer-legal"><span>© '+new Date().getFullYear()+' BookVoice FM. Show Organizer: Michael J. Helm.</span><span style="max-width:68ch">Design preview: author, episode, book and recognition slots are labelled placeholders, replaced with confirmed BookVoice FM sessions before launch.</span></div></div></div>';
 $("#menuBtn").addEventListener("click",function(){
  var open=$("#navLinks").classList.toggle("open");
  this.setAttribute("aria-expanded",open);this.setAttribute("aria-label",open?"Close menu":"Open menu");this.textContent=open?"✕":"☰";
 });
 $("#themeBtn").addEventListener("click",function(){
  var dark=document.documentElement.getAttribute("data-theme")!=="dark";
  document.documentElement.setAttribute("data-theme",dark?"dark":"light");
  this.textContent=dark?"☀":"☾";
  this.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");
 });
 $("#identityClose").addEventListener("click",function(){$("#identityNotice").remove()});
 $("#bpPlay").addEventListener("click",toggleTrack);
 document.addEventListener("keydown",function(e){if(e.key==="Escape")$("#modalRoot").innerHTML=""});
 /* One delegated handler for every internal link on the site — header
    nav, mobile menu, ticker, footer sitemap, CTAs, cards, crumbs and
    modal links, including links rendered later by filters and tabs.
    It runs on document (before any window-level fragment handling in the
    preview shell) and prevents the default URL navigation, which the
    sandboxed panel would otherwise swallow. Mailto and external links
    are left alone. */
 document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(typeof e.button==="number"&&e.button!==0)return;
  var t=e.target;
  var a=t&&t.closest?t.closest("a[href]"):null;
  if(!a)return;
  var href=a.getAttribute("href")||"";
  if(href.indexOf("#/")!==0&&href!=="#")return;
  e.preventDefault();
  navigate(href==="#"?"":href.slice(2));
 });
 /* Back/forward and hand-typed hashes on a normal http(s) host. */
 window.addEventListener("hashchange",function(){
  var p=pathFromHash();
  if(p!==currentPath){currentPath=p;render()}
 });
 render();
 /* Fraud and impersonation notice, shown straight away on entry.
    State lives in memory for this visit only, so it appears once when
    the site is entered and never again during internal navigation. */
 var noticeShown=false;
 function showEntryNotice(){
  if(noticeShown)return;
  noticeShown=true;
  $("#noticeRoot").innerHTML='<div class="notice-back" id="noticeBack"><div class="notice" role="dialog" aria-modal="true" aria-labelledby="noticeTitle">'+
  '<p class="notice-eyebrow">Important notice</p>'+
  '<h2 id="noticeTitle">Fraud and impersonation warning</h2>'+
  '<p>BookVoice FM is an independent literary media and broadcasting platform — home to author interviews, live readings and conversations about books, at 88.3 FM.</p>'+
  '<p>People on our team, and partners we have authorized, may get in touch about an interview, a feature, an event or one of our author services. If anyone contacts you saying they speak for BookVoice FM, check with us first at <a href="mailto:'+SUPPORT+'">'+SUPPORT+'</a> before you reply.</p>'+
  '<div class="notice-callout"><strong>Verify before responding:</strong> make sure the web address is <strong>bookvoicefm.com</strong> before you follow a link, share any information or send a payment.</div>'+
  '<div class="notice-actions"><a class="notice-link" id="noticeDisclaimer" href="#/disclaimer">Read full Disclaimer</a><button class="btn btn-amber" id="noticeOk" type="button">I understand</button></div>'+
  '</div></div>';
  document.body.style.overflow="hidden";
  function closeNotice(){
   $("#noticeRoot").innerHTML="";
   document.body.style.overflow="";
   document.removeEventListener("keydown",noticeKeys,true);
  }
  function noticeKeys(e){
   if(e.key==="Escape"){closeNotice();return}
   if(e.key!=="Tab")return;
   var items=$$("#noticeRoot a[href],#noticeRoot button");
   if(!items.length)return;
   var first=items[0],last=items[items.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
  document.addEventListener("keydown",noticeKeys,true);
  $("#noticeOk").addEventListener("click",closeNotice);
  $("#noticeDisclaimer").addEventListener("click",function(e){
   e.preventDefault();
   closeNotice();
   navigate("disclaimer");
  });
  /* Focus without scrolling, so the notice opens at its heading on
     phones instead of jumping down to the button. */
  try{$("#noticeOk").focus({preventScroll:true})}catch(e){}
  var panel=$("#noticeRoot .notice");if(panel)panel.scrollTop=0;
 }
 showEntryNotice();
 attemptAutoplay();
 setInterval(updatePlayer,1000);
})();