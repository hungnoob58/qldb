// Thực thể: CLB (không có cờ) và đội tuyển (có cờ). Định dạng: id|tên|sức mạnh|cờ
const E={};
`cahn|Công An Hà Nội|78
namdinh|Thép Xanh Nam Định|77
hanoi|Hà Nội FC|75
thecong|Thể Công - Viettel|76
hcmc|TP. Hồ Chí Minh|70
haiphong|Hải Phòng|72
binhduong|Becamex Bình Dương|71
slna|Sông Lam Nghệ An|69
thanhhoa|Đông Á Thanh Hóa|70
hagl|HAGL|67
real|Real Madrid|91
mancity|Manchester City|90
barca|FC Barcelona|89
arsenal|Arsenal|89
liverpool|Liverpool|89
mu|Manchester United|82
chelsea|Chelsea|86
spurs|Tottenham|83
newcastle|Newcastle|82
villa|Aston Villa|81
atletico|Atlético Madrid|85
sevilla|Sevilla|78
sociedad|Real Sociedad|79
villarreal|Villarreal|77
inter|Inter Milan|87
milan|AC Milan|84
juve|Juventus|84
napoli|Napoli|84
roma|AS Roma|80
atalanta|Atalanta|82
bayern|Bayern Munich|89
dortmund|Dortmund|83
leverkusen|Leverkusen|85
leipzig|RB Leipzig|82
frankfurt|Eintracht Frankfurt|77
stuttgart|Stuttgart|78
psg|Paris Saint-Germain|88
marseille|Marseille|78
monaco|Monaco|79
lille|Lille|77
lyon|Lyon|77
nice|Nice|75
alhilal|Al-Hilal|81
alnassr|Al-Nassr|80
kobe|Vissel Kobe|74
urawa|Urawa Reds|73
ulsan|Ulsan HD|72
buriram|Buriram United|70
shport|Shanghai Port|68
johor|Johor Darul Ta'zim|66
vn|Việt Nam|0|🇻🇳
th|Thái Lan|76|🇹🇭
id|Indonesia|78|🇮🇩
my|Malaysia|70|🇲🇾
ph|Philippines|64|🇵🇭
sg|Singapore|62|🇸🇬
mm|Myanmar|60|🇲🇲
kh|Campuchia|58|🇰🇭
la|Lào|54|🇱🇦
jp|Nhật Bản|86|🇯🇵
kr|Hàn Quốc|84|🇰🇷
ir|Iran|82|🇮🇷
au|Úc|80|🇦🇺
sa|Ả Rập Xê Út|78|🇸🇦
qa|Qatar|74|🇶🇦
uz|Uzbekistan|73|🇺🇿
iq|Iraq|72|🇮🇶
jo|Jordan|71|🇯🇴
cn|Trung Quốc|66|🇨🇳
ae|UAE|70|🇦🇪
om|Oman|65|🇴🇲
ar|Argentina|91|🇦🇷
fr|Pháp|90|🇫🇷
br|Brazil|90|🇧🇷
es|Tây Ban Nha|90|🇪🇸
en|Anh|89|🏴󠁧󠁢󠁥󠁮󠁧󠁿
pt|Bồ Đào Nha|88|🇵🇹
de|Đức|87|🇩🇪
nl|Hà Lan|86|🇳🇱
be|Bỉ|84|🇧🇪
hr|Croatia|82|🇭🇷
ma|Morocco|82|🇲🇦
us|Mỹ|80|🇺🇸
mx|Mexico|79|🇲🇽
it|Ý|85|🇮🇹
uy|Uruguay|83|🇺🇾
co|Colombia|82|🇨🇴
ch|Thụy Sĩ|79|🇨🇭
dk|Đan Mạch|79|🇩🇰
at|Áo|78|🇦🇹
sn|Senegal|78|🇸🇳
eg|Ai Cập|76|🇪🇬
ng|Nigeria|75|🇳🇬
ci|Bờ Biển Ngà|75|🇨🇮
cm|Cameroon|72|🇨🇲
dz|Algeria|73|🇩🇿
tn|Tunisia|72|🇹🇳
gh|Ghana|72|🇬🇭
ca|Canada|75|🇨🇦
pa|Panama|66|🇵🇦
ec|Ecuador|77|🇪🇨
py|Paraguay|72|🇵🇾
pl|Ba Lan|76|🇵🇱
se|Thụy Điển|76|🇸🇪
no|Na Uy|78|🇳🇴
tr|Thổ Nhĩ Kỳ|77|🇹🇷
ua|Ukraine|75|🇺🇦
za|Nam Phi|68|🇿🇦
nz|New Zealand|62|🇳🇿
cl|Chile|74|🇨🇱
jm|Jamaica|64|🇯🇲
sy|Syria|64|🇸🇾
bh|Bahrain|63|🇧🇭
ps|Palestine|62|🇵🇸
kg|Kyrgyzstan|61|🇰🇬
in|Ấn Độ|58|🇮🇳
lb|Liban|57|🇱🇧
tj|Tajikistan|60|🇹🇯
kw|Kuwait|59|🇰🇼
rs|Serbia|76|🇷🇸
cz|Séc|74|🇨🇿
sc|Scotland|73|🏴󠁧󠁢󠁳󠁣󠁴󠁿
gr|Hy Lạp|72|🇬🇷
hu|Hungary|72|🇭🇺
ro|Romania|70|🇷🇴
wl|Wales|71|🏴󠁧󠁢󠁷󠁬󠁳󠁿
ml|Mali|70|🇲🇱
cd|CHDC Congo|69|🇨🇩
pe|Peru|70|🇵🇪
ve|Venezuela|66|🇻🇪
bo|Bolivia|62|🇧🇴
cr|Costa Rica|68|🇨🇷
hn|Honduras|62|🇭🇳
ht|Haiti|58|🇭🇹
cw|Curaçao|56|🇨🇼
sv|El Salvador|57|🇸🇻
nc|New Caledonia|48|🇳🇨
fj|Fiji|46|🇫🇯
sb|Quần đảo Solomon|44|🇸🇧
is|Iceland|66|1
fi|Phần Lan|66|1
nir|Bắc Ireland|64|1
si|Slovenia|66|1
bg|Bulgaria|64|1
al|Albania|65|1
ba|Bosnia & Herzegovina|65|1
mk|Bắc Macedonia|63|1
me|Montenegro|62|1
ge|Gruzia|65|1
am|Armenia|59|1
az|Azerbaijan|58|1
kz|Kazakhstan|58|1
by|Belarus|58|1
lt|Litva|55|1
lv|Latvia|52|1
ee|Estonia|50|1
md|Moldova|50|1
lu|Luxembourg|53|1
mt|Malta|46|1
cy|Síp|57|1
fo|Quần đảo Faroe|48|1
gi|Gibraltar|38|1
ad|Andorra|40|1
sm|San Marino|35|1
li|Liechtenstein|38|1
xk|Kosovo|62|1
il|Israel|64|1
sk|Slovakia|68|1
ie|Ireland|68|1
bd|Bangladesh|50|1
np|Nepal|46|1
lk|Sri Lanka|40|1
mv|Maldives|42|1
bt|Bhutan|36|1
af|Afghanistan|52|1
pk|Pakistan|42|1
hk|Hồng Kông|50|1
mo|Ma Cao|36|1
tw|Đài Loan|52|1
mn|Mông Cổ|44|1
kp|CHDCND Triều Tiên|62|1
tm|Turkmenistan|54|1
ye|Yemen|52|1
bn|Brunei|38|1
tl|Đông Timor|44|1
gu|Guam|34|1
ao|Angola|65|1
zm|Zambia|64|1
zw|Zimbabwe|58|1
ke|Kenya|60|1
ug|Uganda|62|1
tz|Tanzania|60|1
et|Ethiopia|54|1
sd|Sudan|58|1
ly|Libya|58|1
ga|Gabon|64|1
gn|Guinea|64|1
bj|Benin|62|1
tg|Togo|56|1
ne|Niger|55|1
mr|Mauritania|58|1
mz|Mozambique|60|1
na|Namibia|58|1
bw|Botswana|52|1
mw|Malawi|54|1
rw|Rwanda|54|1
bi|Burundi|52|1
mg|Madagascar|58|1
gm|Gambia|54|1
sl|Sierra Leone|52|1
lr|Liberia|50|1
gw|Guinea-Bissau|56|1
gq|Guinea Xích Đạo|58|1
cg|Congo|58|1
cf|Trung Phi|48|1
td|Chad|46|1
ss|Nam Sudan|40|1
sz|Eswatini|44|1
ls|Lesotho|44|1
km|Comoros|50|1
mu|Mauritius|46|1
so|Somalia|38|1
dj|Djibouti|38|1
er|Eritrea|38|1
cv|Cabo Verde|66|1
st|São Tomé và Príncipe|36|1
bf|Burkina Faso|66|1
sey|Seychelles|40|1
tt|Trinidad & Tobago|56|1
gt|Guatemala|58|1
ni|Nicaragua|52|1
sr|Suriname|52|1
gy|Guyana|48|1
cu|Cuba|52|1
do|Cộng hòa Dominica|52|1
bb|Barbados|40|1
bm|Bermuda|44|1
kn|St Kitts & Nevis|40|1
ag|Antigua & Barbuda|40|1
gd|Grenada|42|1
bz|Belize|40|1
pr|Puerto Rico|40|1
ky|Quần đảo Cayman|36|1
aw|Aruba|34|1
lc|Saint Lucia|38|1
dm|Dominica|36|1
bs|Bahamas|34|1
pf|Tahiti|40|1
vu|Vanuatu|42|1
pg|Papua New Guinea|42|1
ws|Samoa|36|1
to|Tonga|34|1
ck|Quần đảo Cook|34|1
as|American Samoa|28|1`.split("\n").forEach(l=>{const[i,n,r,f]=l.split("|");E[i]=[n,+r,f||""]});

// Giải đấu: k = l (đấu vòng tròn) | c (loại trực tiếp); pz = tiền thưởng vô địch (triệu €)
const VL=["cahn","namdinh","hanoi","thecong","hcmc","haiphong","binhduong","slna","thanhhoa","hagl"];
const C=[
{id:"vl",n:"V-League",k:"l",g:"Trong nước",pz:6,t:VL},
{id:"cqg",n:"Cúp Quốc gia",k:"c",g:"Trong nước",pz:3,t:VL},
{id:"epl",n:"Ngoại hạng Anh",k:"l",g:"Châu Âu",pz:30,t:["mancity","arsenal","liverpool","mu","chelsea","spurs","newcastle","villa"]},
{id:"ll",n:"La Liga",k:"l",g:"Châu Âu",pz:25,t:["real","barca","atletico","sevilla","sociedad","villarreal"]},
{id:"sa",n:"Serie A",k:"l",g:"Châu Âu",pz:22,t:["inter","milan","juve","napoli","roma","atalanta"]},
{id:"bl",n:"Bundesliga",k:"l",g:"Châu Âu",pz:22,t:["bayern","dortmund","leverkusen","leipzig","frankfurt","stuttgart"]},
{id:"l1",n:"Ligue 1",k:"l",g:"Châu Âu",pz:18,t:["psg","marseille","monaco","lille","lyon","nice"]},
{id:"cl",n:"Champions League",k:"c",g:"Cúp châu lục",pz:60,t:["real","mancity","arsenal","liverpool","barca","bayern","psg","inter","leverkusen","atletico","milan","dortmund","chelsea","juve","napoli","mu"]},
{id:"acle",n:"AFC Champions League Elite",k:"c",g:"Cúp châu lục",pz:12,t:["cahn","namdinh","alhilal","alnassr","kobe","urawa","ulsan","buriram","shport","johor"]},
{id:"aff",n:"AFF Cup",k:"l",ev:[2,0],g:"Đội tuyển",pz:4,t:["vn","th","id","my","ph","sg","mm","kh"]},
{id:"sea",n:"SEA Games",k:"c",ev:[2,1],g:"Đội tuyển",pz:3,t:["vn","th","id","my","ph","mm","kh","la"]},
{id:"ac",n:"Asian Cup 24 đội",k:"w",ev:[4,3],g:"Đội tuyển",pz:15,ko:16,t:["vn","jp","kr","ir","au","sa","qa","uz","th","id","iq","jo","cn","ae","om","my","sy","bh","ps","kg","in","lb","tj","kw"]},
{id:"fr",n:"Giao hữu quốc tế",k:"f",g:"Đội tuyển",pz:0,opt:1,t:[]},
{id:"wc",n:"World Cup 48 đội",k:"w",ev:[4,2],g:"Đội tuyển",pz:50,ko:32,cf:1,t:[]}
];

// Cầu thủ: id, tên thi đấu, tên gốc, CLB, vị trí, quốc tịch, quốc tịch gốc, tuổi, OVR, phong độ(+3/+1/0/-2), thể lực, giá(€M), năm ở VN
const VNAME="Việt Nam";
const RAW=[
[1,"Nguyễn Filip","Filip Nguyen","cahn","GK",VNAME,"CH Séc",33,79,1,96,1.5,5],
[2,"Nguyễn Quang Hải","Nguyễn Quang Hải","cahn","MF",VNAME,VNAME,29,78,3,94,1.2,29],
[3,"Alan Grafite","Alan Grafite","cahn","FW","Brazil","Brazil",28,77,3,92,1.1,4],
[4,"Leo Artur","Leo Artur","cahn","MF","Brazil","Brazil",31,78,3,90,1.3,3],
[5,"Jason Quang Vinh","Jason Pendant","cahn","DF",VNAME,"Pháp",29,77,1,95,1,5],
[6,"Bùi Hoàng Việt Anh","Bùi Hoàng Việt Anh","cahn","DF",VNAME,VNAME,27,76,0,95,.9,27],
[7,"Nguyễn Xuân Son","Rafaelson","namdinh","FW",VNAME,"Brazil",29,82,3,97,3.5,6],
[8,"Hendrio Araujo","Hendrio Araujo","namdinh","MF","Brazil","Brazil",32,79,1,91,1.8,5],
[9,"Caio Cesar","Caio Cesar","namdinh","MF","Brazil","Brazil",30,76,0,93,1,2],
[10,"Phạm Tuấn Hải","Phạm Tuấn Hải","hanoi","FW",VNAME,VNAME,28,77,1,95,1.1,28],
[11,"Đỗ Hùng Dũng","Đỗ Hùng Dũng","hanoi","MF",VNAME,VNAME,32,75,0,88,.7,32],
[12,"Nguyễn Hoàng Đức","Nguyễn Hoàng Đức","thecong","MF",VNAME,VNAME,28,79,1,94,1.5,28],
[13,"Pedro Henrique","Pedro Henrique","thecong","FW","Brazil","Brazil",29,76,1,92,1.1,3],
[14,"Gabriel Costa","Gabriel Costa","hcmc","FW","Brazil","Brazil",27,74,1,93,.9,6],
[15,"Lucas Vinícius","Lucas Vinícius","haiphong","MF","Brazil","Brazil",30,75,0,92,.9,5],
[16,"Đặng Văn Lâm","Đặng Văn Lâm","thecong","GK",VNAME,VNAME,33,74,0,90,.6,33],
[17,"Đoàn Văn Hậu","Đoàn Văn Hậu","hanoi","DF",VNAME,VNAME,27,76,1,94,1,27],
[20,"Vinícius Júnior","Vinícius Júnior","real","FW","Brazil","Brazil",26,92,3,98,180,0],
[21,"Kylian Mbappé","Kylian Mbappé","real","FW","Pháp","Pháp",27,92,1,97,180,0],
[22,"Jude Bellingham","Jude Bellingham","real","MF","Anh","Anh",23,91,3,98,170,0],
[23,"Thibaut Courtois","Thibaut Courtois","real","GK","Bỉ","Bỉ",34,89,0,95,45,0],
[24,"Erling Haaland","Erling Haaland","mancity","FW","Na Uy","Na Uy",26,92,3,97,185,0],
[25,"Rodri","Rodri","mancity","MF","Tây Ban Nha","Tây Ban Nha",30,91,1,94,130,0],
[26,"Phil Foden","Phil Foden","mancity","MF","Anh","Anh",26,88,0,95,110,0],
[27,"Lamine Yamal","Lamine Yamal","barca","FW","Tây Ban Nha","Tây Ban Nha",19,91,3,99,190,0],
[28,"Raphinha","Raphinha","barca","FW","Brazil","Brazil",29,89,3,96,95,0],
[29,"Pedri","Pedri","barca","MF","Tây Ban Nha","Tây Ban Nha",23,89,1,94,115,0],
[30,"Bukayo Saka","Bukayo Saka","arsenal","FW","Anh","Anh",25,90,3,97,140,0],
[31,"Declan Rice","Declan Rice","arsenal","MF","Anh","Anh",27,89,1,98,120,0],
[32,"Mohamed Salah","Mohamed Salah","liverpool","FW","Ai Cập","Ai Cập",34,90,3,94,75,0],
[33,"Virgil van Dijk","Virgil van Dijk","liverpool","DF","Hà Lan","Hà Lan",35,89,1,93,50,0],
[34,"Bruno Fernandes","Bruno Fernandes","mu","MF","Bồ Đào Nha","Bồ Đào Nha",31,87,0,96,70,0],
[35,"Kobbie Mainoo","Kobbie Mainoo","mu","MF","Anh","Anh",21,83,1,95,65,0],
[36,"Harry Kane","Harry Kane","bayern","FW","Anh","Anh",33,90,3,95,100,0],
[37,"Lautaro Martínez","Lautaro Martínez","inter","FW","Argentina","Argentina",28,88,1,95,110,0],
[38,"Ousmane Dembélé","Ousmane Dembélé","psg","FW","Pháp","Pháp",29,89,3,95,100,0],
[40,"Nguyễn Đình Bắc","Nguyễn Đình Bắc","cahn","FW",VNAME,VNAME,22,76,3,96,1.2,22],
[41,"Nguyễn Tiến Linh","Nguyễn Tiến Linh","binhduong","FW",VNAME,VNAME,29,77,1,93,1.3,29],
[42,"Nguyễn Văn Quyết","Nguyễn Văn Quyết","hanoi","MF",VNAME,VNAME,35,74,0,85,.6,35],
[43,"Nguyễn Công Phượng","Nguyễn Công Phượng","hcmc","FW",VNAME,VNAME,31,74,0,90,.8,31],
[44,"Phan Văn Đức","Phan Văn Đức","slna","MF",VNAME,VNAME,30,75,1,92,.9,30],
[45,"Đỗ Duy Mạnh","Đỗ Duy Mạnh","hanoi","DF",VNAME,VNAME,30,76,0,92,.9,30],
[46,"Nguyễn Thành Chung","Nguyễn Thành Chung","hanoi","DF",VNAME,VNAME,29,75,0,93,.8,29],
[47,"Quế Ngọc Hải","Quế Ngọc Hải","hcmc","DF",VNAME,VNAME,33,73,0,88,.5,33],
[48,"Trần Nguyên Mạnh","Trần Nguyên Mạnh","namdinh","GK",VNAME,VNAME,35,75,0,90,.5,35],
[49,"Nguyễn Văn Toàn","Nguyễn Văn Toàn","hagl","FW",VNAME,VNAME,30,73,0,91,.6,30],
[50,"Vũ Văn Thanh","Vũ Văn Thanh","hagl","DF",VNAME,VNAME,30,74,0,92,.6,30],
[51,"Nhâm Mạnh Dũng","Nhâm Mạnh Dũng","thecong","MF",VNAME,VNAME,26,74,1,94,.8,26],
[52,"Hồ Tấn Tài","Hồ Tấn Tài","hcmc","DF",VNAME,VNAME,28,73,0,93,.6,28],
[53,"Bùi Tiến Dũng","Bùi Tiến Dũng","hanoi","GK",VNAME,VNAME,29,74,0,92,.6,29],
[54,"Nguyễn Thanh Bình","Nguyễn Thanh Bình","thecong","FW",VNAME,VNAME,25,74,1,95,.8,25],
[55,"Lê Phạm Thành Long","Lê Phạm Thành Long","cahn","MF",VNAME,VNAME,28,75,1,94,.9,28],
[56,"Nguyễn Hai Long","Nguyễn Hai Long","hanoi","MF",VNAME,VNAME,25,75,1,95,.9,25],
[57,"Phạm Xuân Mạnh","Phạm Xuân Mạnh","slna","DF",VNAME,VNAME,30,74,0,92,.6,30]
];

// Phân bổ 48 suất World Cup theo khu vực: g = số bảng, d = vé trực tiếp, p = suất vào play-off liên lục địa
const CF={
uefa:{n:"Châu Âu",g:9,d:16,p:0,t:["fr","es","en","pt","de","nl","be","hr","it","ch","dk","at","pl","se","no","tr","ua","rs","cz","sc","gr","hu","ro","wl","is","fi","nir","si","bg","al","ba","mk","me","ge","am","az","kz","by","lt","lv","ee","md","lu","mt","cy","fo","gi","ad","sm","li","xk","il","sk","ie"],rule:"54 đội chia 9 bảng, đá vòng tròn một lượt. 9 đội nhất bảng cùng 7 đội nhì bảng xuất sắc nhất giành 16 vé."},
caf:{n:"Châu Phi",g:9,d:9,p:1,t:["ma","sn","eg","ng","ci","cm","dz","tn","gh","za","ml","cd","ao","zm","zw","ke","ug","tz","et","sd","ly","ga","gn","bj","tg","ne","mr","mz","na","bw","mw","rw","bi","mg","gm","sl","lr","gw","gq","cg","cf","td","ss","sz","ls","km","mu","so","dj","er","cv","st","bf","sey"],rule:"54 đội chia 9 bảng. 9 đội nhất bảng giành vé trực tiếp; nhì bảng xuất sắc nhất vào play-off liên lục địa."},
afc:{n:"Châu Á",g:8,d:8,p:1,t:["vn","jp","kr","ir","au","sa","qa","uz","th","id","iq","jo","cn","ae","om","my","sy","bh","ps","kg","in","lb","tj","kw","ph","sg","mm","kh","la","bd","np","lk","mv","bt","af","pk","hk","mo","tw","mn","kp","tm","ye","bn","tl","gu"],rule:"46 đội chia 8 bảng. 8 đội nhất bảng giành vé trực tiếp; nhì bảng xuất sắc nhất vào play-off liên lục địa."},
conmebol:{n:"Nam Mỹ",g:1,d:6,p:1,t:["ar","br","uy","co","ec","py","cl","pe","ve","bo"],rule:"10 đội đá vòng tròn một lượt. Top 6 giành vé, đội hạng 7 vào play-off liên lục địa."},
concacaf:{n:"Bắc & Trung Mỹ",g:4,d:6,p:2,t:["us","mx","ca","pa","jm","cr","hn","ht","cw","sv","tt","gt","ni","sr","gy","cu","do","bb","bm","kn","ag","gd","bz","pr","ky","aw","lc","dm","bs"],rule:"29 đội chia 4 bảng. 4 nhất bảng và 2 nhì bảng xuất sắc nhất giành 6 vé (đội chủ nhà thuộc khu vực tự động dự, không phải đá vòng loại); 2 nhì bảng kế tiếp vào play-off liên lục địa."},
ofc:{n:"Châu Đại Dương",g:2,d:1,p:1,t:["nz","nc","fj","sb","pf","vu","pg","ws","to","ck","as"],rule:"11 đội chia 2 bảng. Nhất bảng có thành tích tốt hơn giành vé, nhất bảng còn lại vào play-off liên lục địa."}};
const PORULE="Play-off liên lục địa: 6 đội (1 Á, 1 Phi, 1 Nam Mỹ, 2 Bắc Trung Mỹ, 1 Châu Đại Dương) xếp theo BXH thế giới. 2 đội hạt giống cao nhất vào thẳng chung kết, 4 đội còn lại đá bán kết (hạng 3 gặp hạng 6, hạng 4 gặp hạng 5). Hai trận chung kết lấy 2 vé cuối.";
C.find(c=>c.id==="wc").t=Object.values(CF).flatMap(f=>[...f.t,...(f.host||[])]);

// Chủ nhà World Cup theo từng kỳ (kỳ không có trong bảng sẽ chọn ngẫu nhiên một nước)
const WCH={2026:["us","mx","ca"],2030:["es","pt","ma"],2034:["sa"]};
const hostsOf=y=>WCH[y]||[["fr","de","br","ar","jp","kr","au","it","nl","en","us","eg","tr","co"][Math.floor(Math.random()*14)]];

C.find(c=>c.id==="fr").t=Object.keys(E).filter(i=>E[i][2]);
