const BASE=""; // media files sit next to index.html
const seq=(n,c,e="jpg")=>Array.from({length:c},(_,i)=>`${n} (${i+1}).${e}`);
const P=(id,name,cat,desc,media=[])=>({id,name,cat,desc,media});
const PROJECTS=[
P("wayli","Wayli","full","Full brand experience.",seq("wayli",48)),
P("secret","Secret","full","Brand strategy and identity.",seq("secret",30)),
P("taby","Taby","logo","Brand identity.",seq("taby",7)),
P("ai-character","AI Character","ai","Character concepts and videos.",["froha1.png","froha2.jpeg","froha3.jpeg","froha4.jpeg","froha5.jpeg","froha6.png",...[1,2,3,4,5,6].map(n=>`faroha ${n}.mp4`)]),
P("tijaraty","Tijaraty","full","Full project.",seq("tijaraty",20)),
P("dountsaya","Dountsaya","logo","Brand identity.",seq("dountsaya",16)),
P("soknh","Soknh","logo","Brand identity.",[1,2,3,4,5,6,7,8,9].map(n=>`soknh${n}.jpg`)),
P("kedical","Kedical","social","Social media plans.",["social media (2).jpg","social media (6).jpg"]),
P("fitverse","Fitverse","social","English and Arabic social media plans.",["social media (4).jpg","social media (5).jpg"]),
P("ahlan-korea","Ahlan Korea","social","Social media plan.",["social media (1).jpg"]),
P("fiftella","Fiftella","social","Social media plan.",["social media (3).jpg"]),
P("motion","Motion Videos","motion","Motion graphics work.",["motion (1).mp4","motion (4).mp4","motion (2).mp4","motion (3).mp4"]),
P("ai-video","AI Video Production","aivideo","AI-produced videos.",["ai1.mp4","ai2.mp4","ai3.mp4"])
];
// Case-study text: add only the sections you have, in order.
// e.g. PROJECTS[0].role="..."; PROJECTS[0].year="..."; PROJECTS[0].colors=["#123456","#ffffff"];
// PROJECTS[0].sections={"Overview":"...","The challenge":"...","Research and strategy":"..."};
