// Lightweight, zero-dependency English Spell & Phrase Checker for TaskFlow
// Detects misspelled English words, common typos, repeated words, and grammar/phrase errors
// Ignores Khmer script (\u1780-\u17FF), numbers, URLs, emails, and ALL-CAPS acronyms.

export interface SpellIssue {
  original: string;
  start: number;
  end: number;
  type: 'spelling' | 'phrase';
  suggestions: string[];
  reason?: string;
}

// Explicit map of very common English typos -> exact corrections
const COMMON_TYPOS: Record<string, string[]> = {
  teh: ['the'],
  hte: ['the'],
  adn: ['and'],
  nad: ['and'],
  taht: ['that'],
  thta: ['that'],
  waht: ['what'],
  wich: ['which'],
  whcih: ['which'],
  thier: ['their'],
  there: ['there'],
  theyr: ['they'],
  becuase: ['because'],
  beacuse: ['because'],
  becasue: ['because'],
  recieve: ['receive'],
  recieved: ['received'],
  recieving: ['receiving'],
  beleive: ['believe'],
  achive: ['achieve'],
  acheive: ['achieve'],
  seperate: ['separate'],
  seperated: ['separated'],
  definately: ['definitely'],
  definatly: ['definitely'],
  occured: ['occurred'],
  occuring: ['occurring'],
  untill: ['until'],
  tommorow: ['tomorrow'],
  tomorow: ['tomorrow'],
  tommorw: ['tomorrow'],
  tmrw: ['tomorrow'],
  yesterdy: ['yesterday'],
  tody: ['today'],
  toda: ['today'],
  meetting: ['meeting'],
  meting: ['meeting'],
  meating: ['meeting'],
  meeing: ['meeting'],
  schedul: ['schedule'],
  shedule: ['schedule'],
  scedule: ['schedule'],
  schedual: ['schedule'],
  managment: ['management'],
  mangement: ['management'],
  managemnt: ['management'],
  developement: ['development'],
  developmnt: ['development'],
  informatoin: ['information'],
  informaton: ['information'],
  infomation: ['information'],
  proirity: ['priority'],
  priorty: ['priority'],
  prioirty: ['priority'],
  montly: ['monthly'],
  mothly: ['monthly'],
  yealy: ['yearly'],
  yearlly: ['yearly'],
  dialy: ['daily'],
  dailey: ['daily'],
  repot: ['report'],
  reprot: ['report'],
  reprt: ['report'],
  documnet: ['document'],
  docuemnt: ['document'],
  docment: ['document'],
  emial: ['email'],
  emeil: ['email'],
  eamil: ['email'],
  trianing: ['training'],
  traning: ['training'],
  trainning: ['training'],
  interveiw: ['interview'],
  interviev: ['interview'],
  intreview: ['interview'],
  markting: ['marketing'],
  marketting: ['marketing'],
  maketing: ['marketing'],
  offcier: ['officer'],
  oficer: ['officer'],
  offcer: ['officer'],
  reivew: ['review'],
  reveiw: ['review'],
  revew: ['review'],
  assitance: ['assistance'],
  assistnce: ['assistance'],
  attendence: ['attendance'],
  atendance: ['attendance'],
  calender: ['calendar'],
  calander: ['calendar'],
  buisness: ['business'],
  busines: ['business'],
  bussiness: ['business'],
  enviroment: ['environment'],
  enviornment: ['environment'],
  goverment: ['government'],
  governmnt: ['government'],
  necesary: ['necessary'],
  neccessary: ['necessary'],
  neccesary: ['necessary'],
  reccomend: ['recommend'],
  recomend: ['recommend'],
  succesful: ['successful'],
  successfull: ['successful'],
  sucessful: ['successful'],
  writting: ['writing'],
  writng: ['writing'],
  wrting: ['writing'],
  prepair: ['prepare'],
  preapre: ['prepare'],
  preprare: ['prepare'],
  presentaton: ['presentation'],
  presntation: ['presentation'],
  presentaion: ['presentation'],
  submitt: ['submit'],
  submited: ['submitted'],
  sumbit: ['submit'],
  updat: ['update'],
  upadte: ['update'],
  udate: ['update'],
  chekc: ['check'],
  chck: ['check'],
  chech: ['check'],
  finace: ['finance'],
  fianance: ['finance'],
  finanical: ['financial'],
  budjet: ['budget'],
  buget: ['budget'],
  contrct: ['contract'],
  contrat: ['contract'],
  clinet: ['client'],
  cleint: ['client'],
  deadlin: ['deadline'],
  dedline: ['deadline'],
  urgen: ['urgent'],
  ugent: ['urgent'],
  importnt: ['important'],
  importnat: ['important'],
  improtant: ['important'],
  folow: ['follow'],
  fllow: ['follow'],
  offcie: ['office'],
  ofice: ['office'],
  staf: ['staff'],
  employe: ['employee'],
  emplyee: ['employee'],
  salery: ['salary'],
  slary: ['salary'],
  payrol: ['payroll'],
  recuitment: ['recruitment'],
  recruitmnt: ['recruitment'],
  candidat: ['candidate'],
  candiate: ['candidate'],
  performnce: ['performance'],
  perfomance: ['performance'],
  evalution: ['evaluation'],
  evaluaton: ['evaluation'],
  projct: ['project'],
  proejct: ['project'],
  poject: ['project'],
  taks: ['task'],
  tsak: ['task'],
  tesk: ['task'],
  helo: ['hello'],
  helllo: ['hello'],
  wrold: ['world'],
  worl: ['world'],
  plase: ['please'],
  plese: ['please'],
  pleae: ['please'],
  thnaks: ['thanks'],
  thansk: ['thanks'],
  thnk: ['thank'],
  agian: ['again'],
  agin: ['again'],
  alwyas: ['always'],
  alway: ['always'],
  befor: ['before'],
  befroe: ['before'],
  betwen: ['between'],
  betweeen: ['between'],
  chnage: ['change'],
  chagne: ['change'],
  comapny: ['company'],
  compny: ['company'],
  compnay: ['company'],
  complet: ['complete'],
  complte: ['complete'],
  compleat: ['complete'],
  confrim: ['confirm'],
  comfirm: ['confirm'],
  conferm: ['confirm'],
  contcat: ['contact'],
  conatct: ['contact'],
  creat: ['create'],
  craete: ['create'],
  decsion: ['decision'],
  decison: ['decision'],
  deparment: ['department'],
  departmnt: ['department'],
  desciption: ['description'],
  discription: ['description'],
  detials: ['details'],
  deatils: ['details'],
  diferent: ['different'],
  diffrent: ['different'],
  discus: ['discuss'],
  disscuss: ['discuss'],
  discusion: ['discussion'],
  experince: ['experience'],
  experiance: ['experience'],
  explan: ['explain'],
  expalin: ['explain'],
  feeback: ['feedback'],
  feddback: ['feedback'],
  finsihed: ['finished'],
  finsih: ['finish'],
  forwad: ['forward'],
  foward: ['forward'],
  freind: ['friend'],
  frend: ['friend'],
  genral: ['general'],
  generl: ['general'],
  grup: ['group'],
  gorup: ['group'],
  guidence: ['guidance'],
  guidnce: ['guidance'],
  happend: ['happened'],
  happeing: ['happening'],
  immedately: ['immediately'],
  immediatly: ['immediately'],
  includ: ['include'],
  inlcude: ['include'],
  increse: ['increase'],
  increas: ['increase'],
  independant: ['independent'],
  initative: ['initiative'],
  insted: ['instead'],
  intrest: ['interest'],
  issu: ['issue'],
  isue: ['issue'],
  januray: ['January'],
  febuary: ['February'],
  wendsday: ['Wednesday'],
  wedensday: ['Wednesday'],
  thrusday: ['Thursday'],
  saturady: ['Saturday'],
  knowlege: ['knowledge'],
  knowldge: ['knowledge'],
  languge: ['language'],
  langauge: ['language'],
  leadrship: ['leadership'],
  lerning: ['learning'],
  listning: ['listening'],
  maintainance: ['maintenance'],
  maintenence: ['maintenance'],
  manger: ['manager'],
  managr: ['manager'],
  mesage: ['message'],
  messge: ['message'],
  minuts: ['minutes'],
  minits: ['minutes'],
  mornign: ['morning'],
  moring: ['morning'],
  needd: ['need'],
  notificaton: ['notification'],
  notifcation: ['notification'],
  numbr: ['number'],
  opertion: ['operation'],
  operaton: ['operation'],
  oppertunity: ['opportunity'],
  oportunity: ['opportunity'],
  organizaton: ['organization'],
  orgnization: ['organization'],
  orgnaize: ['organize'],
  particpate: ['participate'],
  particiapte: ['participate'],
  paymnt: ['payment'],
  payement: ['payment'],
  peopel: ['people'],
  poeple: ['people'],
  persnal: ['personal'],
  personel: ['personnel'],
  planing: ['planning'],
  plannig: ['planning'],
  polcy: ['policy'],
  pollicy: ['policy'],
  positon: ['position'],
  postion: ['position'],
  posible: ['possible'],
  possibel: ['possible'],
  practise: ['practice'],
  probem: ['problem'],
  probelm: ['problem'],
  proces: ['process'],
  proccess: ['process'],
  programe: ['program'],
  progrm: ['program'],
  progres: ['progress'],
  progess: ['progress'],
  proposl: ['proposal'],
  propoal: ['proposal'],
  provid: ['provide'],
  porvide: ['provide'],
  quater: ['quarter'],
  quartr: ['quarter'],
  queston: ['question'],
  quesiton: ['question'],
  qucik: ['quick'],
  qick: ['quick'],
  realy: ['really'],
  relly: ['really'],
  reson: ['reason'],
  reseaon: ['reason'],
  recrod: ['record'],
  reocrd: ['record'],
  regards: ['regards'],
  relatd: ['related'],
  relese: ['release'],
  remider: ['reminder'],
  remnder: ['reminder'],
  remmber: ['remember'],
  remeber: ['remember'],
  repley: ['reply'],
  repy: ['reply'],
  reqest: ['request'],
  requst: ['request'],
  requier: ['require'],
  requrie: ['require'],
  resarch: ['research'],
  reserch: ['research'],
  reslove: ['resolve'],
  resouce: ['resource'],
  resourse: ['resource'],
  responce: ['response'],
  reponse: ['response'],
  responsiblity: ['responsibility'],
  reslt: ['result'],
  resut: ['result'],
  reutrn: ['return'],
  retrun: ['return'],
  saftey: ['safety'],
  safty: ['safety'],
  secutiry: ['security'],
  secrity: ['security'],
  selecton: ['selection'],
  servce: ['service'],
  serivce: ['service'],
  sesison: ['session'],
  sesion: ['session'],
  shoud: ['should'],
  shuld: ['should'],
  similiar: ['similar'],
  simlar: ['similar'],
  softwre: ['software'],
  sofware: ['software'],
  soluton: ['solution'],
  soltion: ['solution'],
  somthing: ['something'],
  somethign: ['something'],
  specfic: ['specific'],
  specifc: ['specific'],
  standrd: ['standard'],
  stndard: ['standard'],
  statment: ['statement'],
  statemnt: ['statement'],
  staus: ['status'],
  stauts: ['status'],
  stratgy: ['strategy'],
  stategy: ['strategy'],
  struture: ['structure'],
  structre: ['structure'],
  studnt: ['student'],
  subejct: ['subject'],
  subjct: ['subject'],
  sucess: ['success'],
  succes: ['success'],
  sugest: ['suggest'],
  suggst: ['suggest'],
  sumary: ['summary'],
  summry: ['summary'],
  suport: ['support'],
  suppport: ['support'],
  survy: ['survey'],
  survye: ['survey'],
  systm: ['system'],
  sytem: ['system'],
  systme: ['system'],
  targe: ['target'],
  targt: ['target'],
  techer: ['teacher'],
  teachr: ['teacher'],
  teme: ['team'],
  taem: ['team'],
  tecnical: ['technical'],
  techincal: ['technical'],
  technlogy: ['technology'],
  telepone: ['telephone'],
  tellegram: ['Telegram'],
  telgram: ['Telegram'],
  tmeplate: ['template'],
  templat: ['template'],
  thursday: ['Thursday'],
  togehter: ['together'],
  togther: ['together'],
  totall: ['total'],
  traking: ['tracking'],
  trackng: ['tracking'],
  transation: ['transaction'],
  transfre: ['transfer'],
  tranfer: ['transfer'],
  truble: ['trouble'],
  tuesady: ['Tuesday'],
  undestand: ['understand'],
  understnd: ['understand'],
  unfortunatly: ['unfortunately'],
  upcomming: ['upcoming'],
  upcomng: ['upcoming'],
  urgentt: ['urgent'],
  usally: ['usually'],
  usualy: ['usually'],
  vacaton: ['vacation'],
  vaild: ['valid'],
  valdi: ['valid'],
  verfy: ['verify'],
  verfiy: ['verify'],
  versoin: ['version'],
  verison: ['version'],
  vidoe: ['video'],
  vedio: ['video'],
  visti: ['visit'],
  visist: ['visit'],
  wekly: ['weekly'],
  weekely: ['weekly'],
  welcom: ['welcome'],
  wellcome: ['welcome'],
  wher: ['where'],
  wheer: ['where'],
  whith: ['with'],
  wiht: ['with'],
  workng: ['working'],
  workign: ['working'],
  workshp: ['workshop'],
  workhop: ['workshop'],
  woud: ['would'],
  wuld: ['would'],
  alot: ['a lot'],
  incharge: ['in charge'],
  aswell: ['as well'],
  thankyou: ['thank you'],
  noone: ['no one'],
  everyday: ['every day'],
  everytime: ['every time'],
  atleast: ['at least'],
  infact: ['in fact'],
  incase: ['in case'],
  inorder: ['in order'],
  followup: ['follow-up'],
};

// Common English phrase / grammar mistakes
const PHRASE_RULES: Array<{ pattern: RegExp; suggestion: string; reason: string }> = [
  { pattern: /\bdiscuss\s+about\b/gi, suggestion: 'discuss', reason: '"discuss" does not need "about"' },
  { pattern: /\breturn\s+back\b/gi, suggestion: 'return', reason: '"return" already means go/come back' },
  { pattern: /\breply\s+back\b/gi, suggestion: 'reply', reason: '"reply" already means respond back' },
  { pattern: /\brepeat\s+again\b/gi, suggestion: 'repeat', reason: '"repeat" already means say/do again' },
  { pattern: /\bmore\s+better\b/gi, suggestion: 'better', reason: 'Use "better" instead of "more better"' },
  { pattern: /\bmore\s+easier\b/gi, suggestion: 'easier', reason: 'Use "easier" instead of "more easier"' },
  { pattern: /\bmore\s+faster\b/gi, suggestion: 'faster', reason: 'Use "faster" instead of "more faster"' },
  { pattern: /\bcan\s+able\s+to\b/gi, suggestion: 'can / is able to', reason: 'Do not combine "can" and "able to"' },
  { pattern: /\bshould\s+of\b/gi, suggestion: 'should have', reason: 'Use "should have" instead of "should of"' },
  { pattern: /\bcould\s+of\b/gi, suggestion: 'could have', reason: 'Use "could have" instead of "could of"' },
  { pattern: /\bwould\s+of\b/gi, suggestion: 'would have', reason: 'Use "would have" instead of "would of"' },
  { pattern: /\byour\s+welcome\b/gi, suggestion: "you're welcome", reason: 'Use "you\'re welcome"' },
  { pattern: /\bfor\s+to\s+/gi, suggestion: 'to ', reason: 'Remove extra "for" before "to"' },
  { pattern: /\bi\s+is\b/gi, suggestion: 'I am', reason: 'Use "I am" instead of "I is"' },
  { pattern: /\bhe\s+are\b/gi, suggestion: 'he is', reason: 'Use "he is" instead of "he are"' },
  { pattern: /\bshe\s+are\b/gi, suggestion: 'she is', reason: 'Use "she is" instead of "she are"' },
  { pattern: /\bthey\s+is\b/gi, suggestion: 'they are', reason: 'Use "they are" instead of "they is"' },
  { pattern: /\bwe\s+is\b/gi, suggestion: 'we are', reason: 'Use "we are" instead of "we is"' },
  { pattern: /\byou\s+is\b/gi, suggestion: 'you are', reason: 'Use "you are" instead of "you is"' },
  { pattern: /\binform\s+to\s+you\b/gi, suggestion: 'inform you', reason: '"inform" does not need "to"' },
  { pattern: /\bjoin\s+with\s+us\b/gi, suggestion: 'join us', reason: 'Use "join us" instead of "join with us"' },
  { pattern: /\brequest\s+for\s+a\b/gi, suggestion: 'request a', reason: '"request" as a verb does not need "for"' },
];

// Core English vocabulary for tasks, office, HR, business, tech, and everyday English
const CORE_WORDS_RAW = `
a about above accept access account achieve across act action active activity actual add address admin administration
admit adopt advance advantage advice advise affect afford afraid after afternoon again against age agency agenda agent
agree agreement ahead aid aim air all allow almost alone along already also although always am among amount an analysis
analyze and anger angle animal announce annual another answer any anyone anything anyway anywhere apart apologize app
appear apply appoint appointment approach approve april archive are area argue argument arm army around arrange arrangement
arrive art article as ask aspect assess assessment assign assignment assist assistance assistant associate assume assure at
attach attachment attack attempt attend attendance attention attitude attract audience audit august author authority auto
automate automatic available average avoid award aware away
back background bad balance ball ban band bank bar base basic basis be bear beat beautiful because become bed before begin
behalf behave behavior behind being believe belong below beneath benefit beside best better between beyond big bill billion
bind biological bird birth bit black blame blank blind block blood blow blue board boat body bond bone book boom boost
boot border born borrow boss both bother bottle bottom bound box boy brain branch brand brave bread break breakfast breath
breathe brick bridge brief bright bring broad broken brother brown budget build building bullet bunch burden burn burst
bury bus business busy but butter button buy by
cabin cabinet cable cake calculate calculation calendar call calm camera camp campaign can cancel candidate cap capable
capacity capital captain capture car card care career careful carry case cash cast cat catch category cause cease celebrate
celebration cell center central century ceremony certain chain chair chairman challenge chamber champion chance change
channel chapter character characteristic charge charity chart chase cheap check checklist cheek cheer chemical chest
chicken chief child childhood chip choice choose church circle circumstance cite citizen city civil claim class classic
classroom clean clear clearly clerk click client climate climb clinic clock close closely closer clothes cloud club clue
cluster coach coal coast coat code coffee coin cold collapse colleague collect collection college color column combine
come comfort command comment commercial commission commit commitment committee common communicate communication community
company compare comparison compete competition competitive complain complaint complete completely complex component
compose composition comprehensive computer concentrate concentration concept concern concerned conclude conclusion concrete
condition conduct conference confidence confident confirm conflict confront confuse confusion connect connection conscious
consequence conservative consider considerable consideration consist consistent constant construct construction consult
consultant consume consumer contact contain container content contest context continue continuous contract contrast contribute
contribution control convenient convention conventional conversation convert convince cook cool cooperate cooperation
coordinate coordination cope copy core corner corporate corporation correct correctly cost cottage cotton could council
count counter country county couple courage course court cousin cover cow crack craft crash crazy cream create creation
creative creator creature credit crew crime criminal crisis crisp criteria critic critical criticism criticize crop cross
crowd crucial cruel cruise cry crystal cultural culture cup curious current currently curriculum custom customer cut cycle
dad daily damage dance danger dangerous dare dark darkness data database date daughter day dead deadline deal dealer dear
death debate debt decade decide decision deck declare decline decorate decrease dedicate deep deeply defeat defend defense
deficit define definitely definition degree delay delete deliberate delicate deliver delivery demand demonstrate
denial dense deny depart department departure depend dependent deposit depress depression depth derive describe description
desert deserve design designer desire desk desperate despite destroy destruction detail detailed detect determine develop
developer development device devote dialogue diamond diary dictate dictionary did die diet differ difference different
difficult difficulty dig digital dimension dinner direct direction directly director dirt dirty disagree disappear
disappoint disaster discipline disclose discount discover discovery discuss discussion disease dish disk dismiss display
dispute distance distant distinct distribute distribution district disturb diverse diversity divide division do doctor
document documentation does dog dollar domain domestic dominant dominate done door double doubt down draft drag drama
dramatic dramatically draw drawer drawing dream dress drift drink drive driver drop drug dry due dull dump during dust
duty dynamic
each eager ear early earn earth ease easily east eastern easy eat economic economics economy edge edit edition editor
educate education educational effect effective effectively efficiency efficient effort egg eight either elaborate elbow
elder elect election electric electrical electronic element elementary eliminate elite else email embarrass emerge emergency
emission emotion emotional emphasis emphasize employ employee employer employment empty enable encounter encourage end
enemy energy enforce engage engagement engine engineer engineering enhance enjoy enormous enough ensure enter enterprise
entertain entertainment entire entirely entitle entity entrance entry environment environmental episode equal equally
equipment equivalent era error escape especially essay essential essentially establish establishment estate estimate
eternal ethic ethical evaluate evaluation even evening event eventually ever every everybody everyone everything everywhere
evidence evil exact exactly exam examination examine example exceed excellent except exception exchange excite excited
exciting exclude exclusive excuse execute executive exercise exhibit exhibition exist existence existing exit expand
expansion expect expectation expense expensive experience experiment expert explain explanation explicit explode explore
explosion export expose exposure express expression extend extension extensive extent external extra extraordinary
extreme extremely eye
fabric face facility fact factor factory faculty fail failure faint fair fairly faith fall false familiar family famous
fan fancy far farm farmer fashion fast fat fatal father fault favor favorite fear feature february federal fee feed feel
feeling fellow female fence festival fetch few fiber fiction field fifteen fifth fifty fight figure file fill film filter
final finally finance financial find finding fine finger finish fire firm firmly first fiscal fish fit five fix fixed flag
flame flash flat flavor flaw flee fleet flesh flexible flight float flood floor flow flower fluid fly focus fold folk
follow following food fool foot football for force forecast foreign forest forever forget forgive form formal format
formation former formula forth fortune forty forward found foundation founder four fourth frame framework free freedom
freeze french frequency frequent frequently fresh friday friend friendly friendship from front fruit frustrate fuel full
fully fun function functional fund fundamental funding funeral funny furniture furthermore future
gain galaxy gallery game gang gap garage garbage garden garlic gas gate gather gauge gaze gear gender gene general
generally generate generation generous genius gentle gently genuine gesture get ghost giant gift gifted girl give
given glad glance glass global globe gloom glory glove go goal god gold golden golf good goods govern government
governor grab grace grade gradually graduate grain grand grandfather grandmother grant grass grateful grave great
greater greatest greatly green greet grief grin grind grip grocery ground group grow growth guarantee guard guess guest
guide guideline guilt guilty gun guy gym
habit habitat hair half hall halt hand handle hang happen happily happy harbor hard hardly hardware harm harmony harsh
harvest hat hate have he head headline headquarters heal health healthy hear hearing heart heat heaven heavily heavy heel
height heir held helicopter hell hello help helpful hence her herb here heritage hero hesitate hey hi hide high highlight
highly highway hill him himself hint hip hire his historian historic historical history hit hold hole holiday hollow holy
home honest honey honor hook hope horizon horror horse hospital host hot hotel hour house household housing how however
huge human humor hundred hungry hunt hunter hurry hurt husband hybrid hypothesis
i ice idea ideal identical identify identity idle if ignore ill illegal illness illustrate image imagination imagine
immediate immediately immense immune impact implement implementation imply import importance important impose impossible
impress impression impressive improve improvement in incentive inch incident include including income incorporate
increase increasingly incredible indeed independence independent index indicate indication indicator individual industrial
industry inevitable inevitably infant infect infection inflation influence inform informal information ingredient initial
initially initiate initiative injure injury ink inner innocent input inquiry insect insert inside insight insist inspire
install instance instant instead instinct institute institution instruct instruction instructor instrument insure intact
integrate integrity intellectual intelligence intelligent intend intense intensity intent intention interact interaction
interest interested interesting internal international internet interpret interpretation interval intervene intervention
interview into introduce introduction invade invasion invent invention invest investigate investigation investment investor
invite involve involvement iron is island isolate issue it item its itself
jacket jail jam january jar jaw jazz jeans jet job join joint joke journal journalist journey joy judge judgment juice
july jump june junior jury just justice justify
keen keep key keyboard kick kid kill killer kind king kingdom kiss kit kitchen knee kneel knife knock knot know knowledge
lab label labor laboratory lack ladder lady lake lamp land landing landmark landscape lane language lap large largely
laser last late lately later latest latter laugh launch laundry law lawn lawsuit lawyer lay layer lead leader leadership
leading leaf league lean learn learning least leather leave lecture left leg legacy legal legend legislation legitimate
leisure lemon lend length lens less lesson let letter level liberal liberty library license lid lie life lift light like
likely limit limitation limited line link lion lip liquid list listen listener literally literary literature little live
lively liver living load loan local locate location lock lodge log logic logical lone lonely long look loop loose lose
loss lost lot loud lounge love lovely lover low lower loyal loyalty luck lucky lunch lung luxury
machine mad magazine magic mail main mainly maintain maintenance major majority make maker makeup male mall mama man
manage management manager mandate manipulate manner manual manufacture manufacturer many map marble march margin marine
mark market marketing marriage married marry mask mass massive master match mate material math matter mature maximize
maximum may maybe mayor me meal mean meaning meaningful means meanwhile measure measurement meat mechanic mechanism
media medical medication medicine medium meet meeting melt member membership memory mental mention menu merchant mere
merely merge merit mess message metal meter method metric middle might mild mile military milk mill million mind mine
mineral minimal minimize minimum minister ministry minor minority minute miracle mirror miss missile missing mission
mistake mix mixed mixture mobile mode model moderate modern modest modify module mom moment monday money monitor
monkey month monthly mood moon moral more moreover morning mortal mortgage most mostly mother motion motivate motivation
motor mount mountain mouse mouth move movement movie much mud multiple multiply murder muscle museum music musical
must mutual my myself mystery myth
nail naked name narrative narrow nasty nation national native natural naturally nature near nearby nearly neat necessarily
necessary necessity neck need negative neglect negotiate negotiation neighbor neighborhood neither nerve nervous nest
net network neutral never nevertheless new newly news newsletter next nice night nine no noble nobody nod noise noisy
none nonetheless noon nor norm normal normally north northern nose not note notebook nothing notice notify notion novel
november now nowhere nuclear number numerous nurse nut
oak object objective obligation observe observer obtain obvious obviously occasion occasional occasionally occupy occur
ocean october odd odds of off offend offense offensive offer office officer official often oh oil ok okay old olive
olympic omit on once one ongoing onion online only onto open opening operate operation operator opinion opponent
opportunity oppose opposite opposition opt option or oral orange orbit order ordinary organ organic organization organize
organized orient origin original originally other others otherwise ought our ours ourselves out outcome outdoor outer
outfit outlet outline output outside outstanding oven over overall overcome overflow overlook overnight owe own owner
ownership
pace pack package pad page pain painful paint painter painting pair palace pale palm pan panel panic pant paper parade
parent park parking part partial partially participate participation particular particularly partly partner partnership
party pass passage passenger passion passive past pat patch path patient pattern pause pay payment peace peaceful peak
peanut peer pen penalty pencil pending people pepper per perceive percent percentage perception perfect perfectly perform
performance perhaps period permanent permission permit persist person personal personality personally personnel
perspective persuade pet phase phenomenon philosophy phone photo photograph photographer phrase physical physically
physician piano pick picture pie piece pig pile pill pilot pin pine pink pioneer pipe pitch pizza place plain plan
plane planet planning plant plastic plate platform play player please pleasure plenty plot plug plus pocket poem poet
poetry point pole police policy polish polite political politician politics poll pollute pollution pond pool poor pop
popular population porch port portion portrait pose position positive possess possibility possible possibly post poster
pot potato potential potentially pound pour poverty powder power powerful practical practically practice praise pray
prayer precise precisely predict prefer preference pregnant preliminary premise preparation prepare presence present
presentation preserve president press pressure pretend pretty prevail prevent previous previously price pride priest
primarily primary prime primitive prince princess principal principle print printer prior priority prison prisoner
privacy private prize pro probable probably problem procedure proceed process produce producer product production
profession professional professor profile profit program progress project prominent promise promote promotion prompt
proof proper properly property proportion proposal propose prospect protect protection protein protest proud prove
provide provider province provision provoke psychological psychologist psychology pub public publication publicity
publish publisher pull pulse pump punch punish punishment pupil purchase pure purely purple purpose pursue push put
puzzle
qualify quality quantity quarter quarterly queen quest question quick quickly quiet quietly quit quite quote
rabbit race racial rack radar radiation radical radio rage rail railroad rain raise rally ranch random range rank rapid
rarely rat rate rather ratio rational raw reach react reaction read reader readily reading ready real realistic reality
realize really realm rear reason reasonable reasonably rebel rebuild recall receive recent recently reception recipe
recipient recognition recognize recommend recommendation record recording recover recovery recruit recruitment red
reduce reduction refer reference reflect reflection reform refrigerator refuse regard regarding regardless regime region
regional register registration regret regular regularly regulate regulation reinforce reject relate related relation
relationship relative relatively relax release relevant reliable relief religion religious rely remain remaining remark
remarkable remember remind reminder remote remove render renew rent repair repeat repeatedly replace reply report
reporter represent representation representative republic republican request require requirement rescue research researcher
resemble reservation reserve resident resist resistance resolve resort resource respect respective respectively respond
response responsibility responsible rest restaurant restore restrict restriction result resume retail retain retire
retirement return reveal revenue reverse review revise revision revolution revolutionary reward rhythm rice rich rid
ride rider ridge rifle right rigid ring riot rip rise risk ritual rival river road roar roast rob robot rock rocket rod
role roll roman romantic roof room root rope rose rotate rough roughly round route routine row royal rub rubber rubbish
rude rug ruin rule run runner running rural rush russian
sacred sad sadly safe safely safety said sake salad salary sale sales salt same sample sanction sand sandwich satellite
satisfaction satisfy saturday sauce save saving say scale scan scandal scare scared scary scenario scene schedule
scheme scholar scholarship school science scientific scientist scope score scramble scratch scream screen script
sculpture sea seal search season seat second secondary secret secretary section sector secure security see seed seek
seem seemingly seen segment seize select selection self sell senate senator send senior sense sensitive sentence
separate separately separation september sequence series serious seriously servant serve service session set setting
settle settlement seven seventh seventy several severe severely sew sex sexual shade shadow shake shall shallow shame
shape share shared shareholder sharp sharply she shed sheep sheer sheet shelf shell shelter shepherd shield shift
shine ship shirt shock shoe shoot shop shopping shore short shortly shot should shoulder shout show shower shrink
shrug shut shuttle shy sick side sigh sight sign signal signature significance significant significantly silence silent
silk silly silver similar similarly simple simply simulate sin since sincere sing singer single sink sir sister sit
site situation six sixteen sixth sixty size skate ski skill skilled skin skip skirt sky slam slap slave sleep sleeve
slice slide slight slightly slim slip slope slot slow slowly small smart smash smell smile smoke smooth snack snake
snap snatch snow so soak soap soccer social society sock soft softly software soil solar soldier sole solely solid
solution solve some somebody somehow someone something sometimes somewhat somewhere son song soon sophisticated sorry
sort soul sound soup source south southern space span spanish spare spark speak speaker special specialist specialize
species specific specifically specify spectacle spectrum speech speed spell spelling spend spending sphere spill spin
spirit spiritual spite split spoil spoke spoken sponsor sport spot spouse spray spread spring spy squad square squeeze
stability stable stack staff stage stain stair stake stand standard standing star stare start state statement station
statistical statistics status stay steady steal steam steel steep steer stem step stereo stick stiff still stimulate
stimulus stir stock stomach stone stool stoop stop storage store storm story stove straight strain strange stranger
strap strategic strategy straw streak stream street strength strengthen stress stretch strict strictly strike string
strip stripe stroke strong strongly structure struggle stuck student studio study stuff stumble stupid style subject
submit subsequent subsequently substance substantial subtle suburb succeed success successful successfully such suck
sudden suddenly sue suffer sufficient sugar suggest suggestion suicide suit suitable suite sum summarize summary summer
summit sun sunday super superb superior supermarket supervise supervision supervisor supply support supporter suppose
supposed supreme sure surely surface surge surgeon surgery surprise surprised surprising surprisingly surround survey
survival survive survivor suspect suspend sustain swallow swear sweat sweep sweet swell swim swing switch symbol
sympathy symptom syndrome system systematic
table tablet tackle tag tail take tale talent talk tall tank tap tape target task taste tax taxi tea teach teacher
teaching team tear tease technical technique technology teen teenage teenager telephone telescope television tell temper
temperature temple temporary ten tenant tend tendency tender tennis tent tenth term terminal terms terrible terribly
territory terror terrorism terrorist test testify testimony text textbook texture than thank thanks thanksgiving that
the theater their them theme themselves then theology theoretical theory therapy there thereby therefore these they
thick thief thin thing think thinking third thirst thirty this thorough thoroughly those though thought thousand thread
threat threaten three threshold threw thrill throat through throughout throw thumb thunder thursday thus ticket
tide tie tight tightly tile till tilt time timeline timely timer times tiny tip tire tired tissue title to tobacco
today toe together toilet token told tolerance tolerate tomato tomorrow ton tone tongue tonight too took tool tooth
top topic toss total totally touch tough tour tourism tourist tournament toward towards tower town toxic toy trace
track trade tradition traditional traffic tragedy trail train trainer training trait transaction transfer transform
transformation transit translate translation transmission transmit transparent transport transportation trap trash
travel traveler tray treasure treat treatment treaty tree trek tremendous trend trial triangle tribe trick trigger
trim trip triple triumph troop trophy tropical trouble truck true truly trunk trust truth try tube tuck tuesday
tuition tumble tune tunnel turkey turn turnover tv twelve twenty twice twin twist two type typical typically
ugly ultimate ultimately umbrella unable uncertain uncle under undergo underlie underlying understand understanding
undertake undo unexpected unfortunately unhappy uniform union unique unit unite united unity universal universe
university unknown unless unlike unlikely unlimited unload unlock unnecessary unpleasant until unusual up update
upgrade uphold upon upper upset upside upstairs upward urban urge urgent us usage use used useful user usual usually
utility utilize utter
vacation vaccine vacuum vague valid validate validity valley valuable value van vanish variable variation variety various
vary vast vegetable vehicle veil vein vendor venture venue verb verbal verdict verify version versus vertical very
vessel veteran via viable vibrant vice victim victory video view viewer village violate violation violence violent
virtual virtually virtue virus visible vision visit visitor visual vital vitamin vivid vocal voice void volume
voluntary volunteer vote voter vs vulnerable
wage wagon waist wait waiter wake walk wall wallet wander want war ward warm warmth warn warning warrant warrior
wash waste watch water wave way we weak weakness wealth wealthy weapon wear weather web website wedding wednesday
week weekend weekly weigh weight weird welcome welfare well west western wet whale what whatever wheat wheel when
whenever where whereas wherever whether which while whip whisper white who whoever whole whom whose why wide widely
widen widespread widow width wife wild wilderness wildlife will willing willingness win wind window wine wing winner
winter wipe wire wisdom wise wish wit with withdraw within without witness wolf woman women wonder wonderful wood
wooden wool word work worker working workout workplace workshop world worldwide worm worried worry worse worship
worst worth worthy would wound wrap wreck wrist write writer writing written wrong wrote
yard yarn yeah year yearly yell yellow yes yesterday yet yield you young youngster your yours yourself youth
zero zone zoom
`;

const DICTIONARY: Set<string> = new Set(
  CORE_WORDS_RAW.trim().split(/\s+/).map(w => w.toLowerCase())
);

// Extra common acronyms / proper terms / task terms
const EXTRA_VALID_WORDS = [
  'kafa', 'wis', 'hr', 'kpi', 'kpis', 'okr', 'okrs', 'sop', 'sops', 'ceo', 'cfo', 'coo', 'cto',
  'it', 'ui', 'ux', 'api', 'apis', 'json', 'csv', 'pdf', 'xlsx', 'docx', 'pptx', 'url', 'http',
  'https', 'id', 'ids', 'sms', 'crm', 'erp', 'pos', 'atm', 'vat', 'tin', 'cv', 'jd', 'qa', 'qc',
  'rd', 'pr', 'b2b', 'b2c', 'roi', 'eta', 'eod', 'cob', 'fyi', 'asap', 'tbd', 'n/a', 'na',
  'am', 'pm', 'gmt', 'utc', 'q1', 'q2', 'q3', 'q4', 'fy', 'ytd', 'mtd', 'wfh', 'ooo',
  'telegram', 'whatsapp', 'gmail', 'google', 'sheets', 'docs', 'slides', 'drive', 'zoom',
  'teams', 'slack', 'excel', 'word', 'powerpoint', 'github', 'firebase', 'firestore',
  'cambodia', 'phnom', 'penh', 'khmer', 'asean', 'usd', 'khr', 'riel', 'taskflow', 'taskcal',
  'audit', 'internal', 'panel', 'onboarding', 'offboarding', 'appraisal', 'memo', 'minuted',
  'checklist', 'follow-up', 'followup', 'sync', 'synced', 'syncing', 'backup', 'offline', 'online'
];
EXTRA_VALID_WORDS.forEach(w => DICTIONARY.add(w));

// Check if a word is valid in English (directly or via common suffix stripping)
function isKnownEnglishWord(rawWord: string): boolean {
  const lower = rawWord.toLowerCase();
  if (DICTIONARY.has(lower)) return true;

  // Handle contractions like don't, it's, Mr., etc.
  if (lower.includes("'")) {
    const base = lower.split("'")[0];
    if (DICTIONARY.has(base)) return true;
  }

  // Handle hyphenated words like follow-up, short-term
  if (lower.includes('-')) {
    const parts = lower.split('-').filter(Boolean);
    if (parts.length > 0 && parts.every(p => isKnownEnglishWord(p))) return true;
  }

  // Morphological suffix checks
  const suffixes = ['s', 'es', 'ies', 'ed', 'ied', 'ing', 'er', 'ers', 'est', 'ly', 'ment', 'ness', 'tion', 'ation', 'able', 'ible', 'ful', 'less'];
  for (const suf of suffixes) {
    if (lower.length > suf.length + 2 && lower.endsWith(suf)) {
      const stem = lower.slice(0, -suf.length);
      if (DICTIONARY.has(stem)) return true;
      if (suf === 'ies' || suf === 'ied') {
        if (DICTIONARY.has(stem + 'y')) return true;
      }
      if (suf === 'ed' || suf === 'ing' || suf === 'er' || suf === 'ers') {
        if (DICTIONARY.has(stem + 'e')) return true;
        // Double consonant e.g. planning -> plan, submitted -> submit
        if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
          if (DICTIONARY.has(stem.slice(0, -1))) return true;
        }
      }
      if (suf === 'es' && DICTIONARY.has(stem)) return true;
      if (suf === 'ly' && DICTIONARY.has(stem)) return true;
    }
  }

  return false;
}

// Fast Levenshtein distance
function levenshtein(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[n];
}

function preserveCase(source: string, target: string): string {
  if (!source || !target) return target;
  if (source[0] === source[0].toUpperCase() && source[0] !== source[0].toLowerCase()) {
    return target[0].toUpperCase() + target.slice(1);
  }
  return target;
}

function getSuggestionsForTypo(word: string): string[] {
  const lower = word.toLowerCase();
  if (COMMON_TYPOS[lower]) {
    return COMMON_TYPOS[lower].map(s => preserveCase(word, s));
  }

  const candidates: Array<{ word: string; dist: number }> = [];
  for (const dictWord of DICTIONARY) {
    if (Math.abs(dictWord.length - lower.length) > 2) continue;
    // Quick first-letter or second-letter filter for speed
    if (dictWord[0] !== lower[0] && (lower.length < 2 || dictWord[0] !== lower[1])) continue;
    const dist = levenshtein(lower, dictWord);
    if (dist <= 2 && dist > 0) {
      candidates.push({ word: dictWord, dist });
    }
  }

  candidates.sort((a, b) => a.dist - b.dist || Math.abs(a.word.length - lower.length) - Math.abs(b.word.length - lower.length));
  return candidates.slice(0, 3).map(c => preserveCase(word, c.word));
}

// Get ignored custom words from localStorage
export function getIgnoredWords(): Set<string> {
  try {
    const raw = localStorage.getItem('taskflow_ignored_spell_words');
    if (raw) {
      return new Set(JSON.parse(raw).map((w: string) => w.toLowerCase()));
    }
  } catch {}
  return new Set();
}

export function addIgnoredWord(word: string): void {
  try {
    const set = getIgnoredWords();
    set.add(word.toLowerCase());
    localStorage.setItem('taskflow_ignored_spell_words', JSON.stringify(Array.from(set)));
  } catch {}
}

/**
 * Analyze text for English spelling mistakes, repeated words, and common phrase errors.
 */
export function checkEnglishSpellingAndPhrases(text: string): SpellIssue[] {
  if (!text || !text.trim()) return [];
  const issues: SpellIssue[] = [];
  const ignored = getIgnoredWords();

  // 1. Check phrase grammar rules
  for (const rule of PHRASE_RULES) {
    rule.pattern.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = rule.pattern.exec(text)) !== null) {
      issues.push({
        original: match[0],
        start: match.index,
        end: match.index + match[0].length,
        type: 'phrase',
        suggestions: [preserveCase(match[0], rule.suggestion)],
        reason: rule.reason
      });
    }
  }

  // 2. Check repeated consecutive English words (e.g., "the the", "to to")
  const repeatRegex = /\b([A-Za-z]{2,})\s+\1\b/gi;
  let repMatch: RegExpExecArray | null;
  while ((repMatch = repeatRegex.exec(text)) !== null) {
    issues.push({
      original: repMatch[0],
      start: repMatch.index,
      end: repMatch.index + repMatch[0].length,
      type: 'phrase',
      suggestions: [repMatch[1]],
      reason: 'Repeated word'
    });
  }

  // 3. Check individual English words
  // Strip URLs and emails first by masking them with spaces of equal length
  const maskedText = text
    .replace(/https?:\/\/\S+/gi, m => ' '.repeat(m.length))
    .replace(/\b[\w.+-]+@[\w-]+\.[\w.-]+\b/gi, m => ' '.repeat(m.length));

  const wordRegex = /\b[A-Za-z]+(?:['-][A-Za-z]+)*\b/g;
  let wMatch: RegExpExecArray | null;

  while ((wMatch = wordRegex.exec(maskedText)) !== null) {
    const word = wMatch[0];
    const start = wMatch.index;
    const end = start + word.length;

    // Skip single letters except non-'a'/'i'
    if (word.length <= 1) continue;
    // Skip ALL-CAPS acronyms (e.g. HR, KPI, WIS, API)
    if (word.length >= 2 && word === word.toUpperCase()) continue;
    // Skip if already covered by a phrase issue
    if (issues.some(i => start >= i.start && end <= i.end)) continue;
    // Skip user-ignored words
    if (ignored.has(word.toLowerCase())) continue;

    const lower = word.toLowerCase();

    // Flag immediately if in COMMON_TYPOS
    if (COMMON_TYPOS[lower]) {
      issues.push({
        original: word,
        start,
        end,
        type: 'spelling',
        suggestions: COMMON_TYPOS[lower].map(s => preserveCase(word, s)),
        reason: 'Misspelled word'
      });
      continue;
    }

    // If not in dictionary, check if we have close dictionary suggestions (likely typo)
    if (!isKnownEnglishWord(word)) {
      const suggestions = getSuggestionsForTypo(word);
      // Flag if we found a close English match OR if word has obvious typo patterns (e.g. 3 identical letters in a row, no vowels)
      const hasNoVowels = word.length >= 3 && !/[aeiouy]/i.test(word);
      const hasTripleChar = /(.)\1\1/i.test(word);

      if (suggestions.length > 0 || hasNoVowels || hasTripleChar) {
        issues.push({
          original: word,
          start,
          end,
          type: 'spelling',
          suggestions,
          reason: 'Possible misspelling'
        });
      }
    }
  }

  // Sort issues by start index and remove overlaps
  issues.sort((a, b) => a.start - b.start);
  const nonOverlapping: SpellIssue[] = [];
  for (const issue of issues) {
    if (nonOverlapping.length === 0 || issue.start >= nonOverlapping[nonOverlapping.length - 1].end) {
      nonOverlapping.push(issue);
    }
  }

  return nonOverlapping;
}
