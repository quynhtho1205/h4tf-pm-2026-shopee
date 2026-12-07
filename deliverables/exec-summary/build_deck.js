// Builds Shopee_ExecSummary_VN.pptx with pptxgenjs. Usage: node build_deck.js <dir containing scripts/apply_theme.js>
// Chart data comes from chart_data.json (Case dataset, simulated).
const pptxgen = require('pptxgenjs');
const { applyTheme } = require(process.argv[2] + '/scripts/apply_theme.js');
const D = require('./chart_data.json');
const THEME = { name:'Shopee H4TF', headFontFace:'Arial', bodyFontFace:'Arial',
  colors:{ dk1:'1F1F1F', lt1:'FFFFFF', dk2:'0D2146', lt2:'F4F4F4', accent1:'EE4D2D', accent2:'9C9C9C', accent3:'CFCFCF', accent4:'FCD0C7', accent5:'C2410C', accent6:'5F6B7A', hlink:'EE4D2D', folHlink:'C2410C' } };
const pres = new pptxgen(); pres.layout='LAYOUT_WIDE'; pres.theme={ headFontFace:'Arial', bodyFontFace:'Arial' };
pres.title='Vì sao người mua 18-24 bỏ giỏ hàng trên Shopee';
const OR='EE4D2D', GR='9C9C9C', LG='CFCFCF', NV='0D2146', MUTE='5F6B7A', TINT='FDEDE9', BG='F4F4F4';
pres.defineSlideMaster({ title:'TITLE', background:{ color:NV }, objects:[
  { placeholder:{ options:{ name:'title', type:'title', x:0.8, y:2.0, w:11.7, h:1.9, fontSize:40, bold:true, color:'FFFFFF', valign:'bottom', align:'left' }, text:'' } },
  { placeholder:{ options:{ name:'body', type:'body', x:0.8, y:4.1, w:11.7, h:1.2, fontSize:18, color:'FCD0C7', valign:'top', align:'left' }, text:'' } } ] });
pres.defineSlideMaster({ title:'CONTENT', background:{ color:'FFFFFF' },
  slideNumber:{ x:12.4, y:7.0, w:0.5, h:0.3, fontSize:10, color:MUTE, align:'right' },
  objects:[ { text:{ text:'Nguồn: Case dataset (simulated)', options:{ x:0.6, y:7.0, w:6, h:0.3, fontSize:10, color:MUTE } } },
    { placeholder:{ options:{ name:'title', type:'title', x:0.6, y:0.85, w:12.1, h:0.9, fontSize:24, bold:true, color:NV, valign:'top', align:'left', margin:0 }, text:'' } } ] });
const T=(s,text,o)=>s.addText(text,Object.assign({ isTextBox:true, fontSize:16, color:'1F1F1F', valign:'top', margin:0 },o));
const STEPS=['Vấn đề','Nguyên nhân','Bằng chứng','Giải pháp'];
const nav=(s,k)=>{ const runs=[]; STEPS.forEach((t,i)=>{ runs.push({ text:t, options:{ bold:i==k, color:i==k?OR:'B0B0B0' } }); if(i<3) runs.push({ text:'   ›   ', options:{ color:'B0B0B0' } }); });
  T(s, runs, { x:0.6, y:0.35, w:9, h:0.35, fontSize:12 }); };
const content=(title,k)=>{ const s=pres.addSlide({ masterName:'CONTENT' }); nav(s,k); s.addText(title,{ placeholder:'title' }); return s; };
const big=(s,x,y,w,num,label,color)=>{ T(s,num,{ x,y,w,h:0.95,fontSize:54,bold:true,color:color||OR }); T(s,label,{ x,y:y+1.0,w,h:0.8,fontSize:14,color:MUTE }); };
const axis={ catAxisLabelColor:MUTE, valAxisLabelColor:MUTE, catAxisLabelFontSize:12, valAxisLabelFontSize:11, catAxisLabelFontFace:'+mn-lt', valAxisLabelFontFace:'+mn-lt',
  valGridLine:{ color:'E6E6E6', size:0.75 }, catGridLine:{ style:'none' }, titleFontSize:14, titleColor:MUTE, titleFontFace:'+mn-lt', legendFontSize:12, legendFontFace:'+mn-lt', dataLabelFontFace:'+mn-lt' };
const so=(s,txt,y)=>T(s,[{text:'So what? ',options:{bold:true,color:OR}},{text:txt}],{ x:0.6, y:y||6.3, w:12.1, h:0.5, fontSize:16 });

// 1
let s=pres.addSlide({ masterName:'TITLE' });
s.addText('Phí ship đang khiến người mua 18-24 bỏ giỏ hàng',{ placeholder:'title' });
s.addText('Phân tích dữ liệu case và hướng giải pháp · H4TF PM · 07/12/2026',{ placeholder:'body' });

// 2 Exec summary flow
s=pres.addSlide({ masterName:'CONTENT' });
T(s,'Executive Summary',{ x:0.6, y:0.35, w:9, h:0.35, fontSize:12, bold:true, color:OR });
s.addText('Phí ship trên giỏ nhỏ đang làm Shopee mất đơn của người trẻ',{ placeholder:'title' });
const story=[
 ['Người 18-24 xem nhiều nhất nhưng mua ít nhất','Chiếm 30% lượt xem sản phẩm, nhưng chỉ 3,1% thành đơn (nhóm khác 5,1-5,5%).'],
 ['Họ rơi ở bước giỏ hàng, và đang tệ dần','Giỏ → Checkout giảm từ 45,1% xuống 39,6% trong 12 tháng; các nhóm khác đi ngang.'],
 ['Nguyên nhân là phí ship trên giỏ nhỏ','78% giỏ của 18-24 dưới ngưỡng freeship 200k. Voucher, thanh toán, hủy đơn đều đã bị loại.'],
 ['Gỡ phí ship bằng nhu cầu có sẵn','Minh bạch phí ship, gom đơn từ wishlist: 40,2% → 44,5%, thêm ~10.000 đơn/tháng, không FOMO.']];
story.forEach((r,i)=>{ const y=1.95+i*1.18;
  if(i>0) s.addShape(pres.shapes.LINE,{ x:0.6,y:y-0.14,w:6.3,h:0, line:{ color:'E2E2E2', width:1 } });
  T(s,String(i+1),{ x:0.6,y,w:0.4,h:0.4,fontSize:18,bold:true,color:OR });
  T(s,r[0],{ x:1.05,y,w:5.85,h:0.4,fontSize:17,bold:true,color:NV });
  T(s,r[1],{ x:1.05,y:y+0.42,w:5.85,h:0.6,fontSize:13,color:'404040' }); });
s.addChart(pres.charts.BAR,[{ name:'Phải trả ship', labels:D.bins.map(b=>b+'k'), values:D.rd.map((v,i)=>+D.bins[i]<200?v:0) },{ name:'Freeship', labels:D.bins.map(b=>b+'k'), values:D.rd.map((v,i)=>+D.bins[i]>=200?v:0) }],
  Object.assign({ x:7.3,y:2.35,w:5.5,h:4.2, barDir:'col', barGrouping:'stacked', barGapWidthPct:30, showTitle:false, chartColors:[OR,LG], valAxisMinVal:0, valAxisMaxVal:80, valAxisMajorUnit:20, showLegend:true, legendPos:'b', catAxisLabelFontSize:10, catAxisLabelFrequency:2, catAxisLabelRotate:0 },axis));
T(s,'Tỷ lệ Giỏ → Checkout theo giá trị giỏ (%)',{ x:7.3,y:1.95,w:5.5,h:0.3,fontSize:13,bold:true,color:NV });
T(s,[{text:'Vượt 200k: 40% → 66%',options:{bold:true,color:OR,breakLine:true}},{text:'giá trị giỏ gần như bằng nhau, chỉ khác phí ship',options:{color:MUTE}}],{ x:7.95,y:2.55,w:2.9,h:0.7,fontSize:11 });

// 3 Problem
s=content('Người trẻ ngày càng bỏ giỏ nhiều hơn, các nhóm khác giữ nguyên',0);
s.addChart(pres.charts.LINE,['18-24','25-29','30-39','40+'].map(a=>({ name:a, labels:D.months.map(m=>m.slice(5)+'/'+m.slice(2,4)), values:D.co[a] })),
  Object.assign({ x:0.5,y:1.85,w:8.3,h:4.4, showTitle:true, title:'Tỷ lệ Giỏ → Checkout theo tháng (%)', chartColors:[OR,'8C8C8C','B5B5B5','D5D5D5'], lineSize:2, lineDataSymbolSize:5, valAxisMinVal:35, valAxisMaxVal:55, showLegend:true, legendPos:'b' },axis));
big(s,9.2,2.1,3.5,'−5,5 điểm','Giỏ → Checkout của 18-24: từ 45,1% xuống 39,6% trong 12 tháng');
big(s,9.2,4.0,3.5,'≈ 87-96%','Các bước thanh toán và đặt hàng: mọi nhóm tuổi như nhau',NV);
so(s,'Điểm nghẽn là bước Giỏ → Checkout, nơi người dùng đã có nhu cầu thật nhưng vẫn bỏ đi.');

// 4 Cause
s=content('Giỏ của người trẻ nhỏ, nên phần lớn phải trả phí ship',1);
big(s,0.6,2.0,3.6,'78%','giỏ của 18-24 phải trả ship (nhóm 40+: 43%)');
big(s,0.6,3.9,3.6,'104k','giá trị giỏ trung vị của 18-24, chưa bằng nửa ngưỡng freeship 200k',NV);
s.addChart(pres.charts.BAR,[{ name:'Được freeship', labels:['18-24','25-29','30-39','40+'], values:D.free },{ name:'Phải trả ship', labels:['18-24','25-29','30-39','40+'], values:D.paid }],
  Object.assign({ x:4.6,y:1.85,w:8.2,h:4.4, barDir:'col', barGrouping:'clustered', barGapWidthPct:60, showTitle:true, title:'Tỷ lệ Giỏ → Checkout theo trạng thái ship (%)', chartColors:[LG,OR],
   showValue:true, dataLabelPosition:'outEnd', dataLabelFontSize:12, dataLabelColor:'1F1F1F', dataLabelFormatCode:'0"%"', valAxisMinVal:0, valAxisMaxVal:80, showLegend:true, legendPos:'b' },axis));
so(s,'Cùng điều kiện ship thì mọi tuổi chuyển đổi như nhau. Vấn đề là phí ship, không phải tuổi.');

// 5 Threshold
s=content('Chỉ cần vượt ngưỡng 200k, tỷ lệ checkout nhảy từ 40% lên 66%',2);
s.addChart(pres.charts.BAR,[{ name:'Phải trả ship', labels:D.bins.map(b=>b+'k'), values:D.rd.map((v,i)=>+D.bins[i]<200?v:0) },{ name:'Freeship', labels:D.bins.map(b=>b+'k'), values:D.rd.map((v,i)=>+D.bins[i]>=200?v:0) }],
  Object.assign({ x:0.5,y:1.85,w:8.6,h:4.4, barDir:'col', barGrouping:'stacked', barGapWidthPct:25, showTitle:true, title:'Tỷ lệ Giỏ → Checkout theo giá trị giỏ (%)', chartColors:[OR,LG], valAxisMinVal:0, valAxisMaxVal:80, showLegend:true, legendPos:'b' },axis));
big(s,9.5,2.1,3.2,'40%','giỏ 170-199k (phải trả ship)');
big(s,9.5,4.0,3.2,'66%','giỏ 200-230k (freeship)',NV);
so(s,'Giá trị giỏ gần như bằng nhau, chỉ khác phí ship. Đây là bằng chứng mạnh nhất (p < 0,0001).');

// 6 Survey
s=content('Phí ship là lý do bỏ giỏ số 1, và người dùng sang nơi khác mua',2);
const rn=['Tổng giá cao hơn nơi khác','Phí ship quá cao','Chưa đủ min spend voucher','Giao hàng chậm','Vấn đề thanh toán','Lo về chất lượng','Chỉ lướt xem'];
const ord=rn.map((n,i)=>[n,D.reasons[i]]).sort((a,b)=>a[1]-b[1]);
s.addChart(pres.charts.BAR,[{ name:'Khác', labels:ord.map(o=>o[0]), values:ord.map(o=>o[0]=='Phí ship quá cao'?0:o[1]) },{ name:'Phí ship', labels:ord.map(o=>o[0]), values:ord.map(o=>o[0]=='Phí ship quá cao'?o[1]:0) }],
  Object.assign({ x:0.5,y:1.85,w:8.3,h:4.4, barDir:'bar', barGrouping:'stacked', barGapWidthPct:40, showTitle:true, title:'Lý do bỏ giỏ Shopee (% trong 495 người, chọn nhiều đáp án)', chartColors:[LG,OR], valAxisMinVal:0, valAxisMaxVal:60, showLegend:false },axis));
big(s,9.2,2.1,3.5,'48%','người bỏ giỏ vì phí ship quá cao');
big(s,9.2,4.0,3.5,'49%','trong số đó mua đúng món ấy ở nền tảng khác',NV);
so(s,'Đây là nhu cầu thật đang chảy sang đối thủ, không phải người chỉ lướt xem.');

// 7 Ruled out
s=content('Các nguyên nhân khác đều đã được kiểm tra và loại trừ',2);
const ro=[['Phí ship trên giỏ nhỏ','Nguyên nhân chính',true],['Không biết dùng voucher','18-24 dùng voucher nhiều nhất (67,5%)',false],['Khó khăn khi thanh toán','Không khác biệt theo tuổi',false],['Hủy đơn nhiều','5,9%, ngang các nhóm khác',false],['Giao hàng chậm','18-24 không bị giao chậm hơn',false]];
ro.forEach((r,i)=>{ const y=1.95+i*0.82; s.addShape(pres.shapes.RECTANGLE,{ x:0.6,y,w:7.6,h:0.68, fill:{color:r[2]?TINT:BG}, line:{color:r[2]?TINT:BG} });
  s.addShape(pres.shapes.OVAL,{ x:0.78,y:y+0.14,w:0.4,h:0.4, fill:{color:r[2]?OR:GR}, line:{color:r[2]?OR:GR} });
  T(s,r[2]?'✓':'✕',{ x:0.78,y:y+0.14,w:0.4,h:0.4,fontSize:14,bold:true,color:'FFFFFF',align:'center',valign:'middle' });
  T(s,r[0],{ x:1.4,y,w:3.1,h:0.68,fontSize:16,bold:true,color:r[2]?OR:NV,valign:'middle' });
  T(s,r[1],{ x:4.5,y,w:3.6,h:0.68,fontSize:14,color:'1F1F1F',valign:'middle' }); });
big(s,8.8,2.0,3.9,'p ≈ 0,32','Hiệu ứng "tuổi" mất ý nghĩa khi đưa biến "phải trả ship" vào hồi quy',NV);
big(s,8.8,3.9,3.9,'0,44×','odds checkout khi phải trả ship, yếu tố mạnh nhất trong mô hình');
so(s,'Mọi lời giải thích khác đều không thu hẹp được khoảng cách. Chỉ phí ship làm được.');

// 8 Opportunity
s=content('Thu hẹp nửa khoảng cách mang lại ~10.000 đơn mỗi tháng',3);
const op=[['40,2%','Baseline hiện tại','Giỏ → Checkout của 18-24, TB 9-11/2026',GR],['44,5%','Mục tiêu H1 2027','Thu hẹp ½ khoảng cách với nhóm 25-29',OR],['48,8%','Mốc tham chiếu','Nhóm 25-29 cùng kỳ',NV]];
op.forEach((o,i)=>{ const x=0.6+i*4.1; s.addShape(pres.shapes.RECTANGLE,{ x,y:2.0,w:3.8,h:2.6, fill:{color:i==1?TINT:BG}, line:{color:i==1?TINT:BG} });
  T(s,o[1],{ x:x+0.3,y:2.2,w:3.2,h:0.4,fontSize:14,bold:true,color:MUTE }); T(s,o[0],{ x:x+0.3,y:2.65,w:3.2,h:1.0,fontSize:54,bold:true,color:o[3] }); T(s,o[2],{ x:x+0.3,y:3.75,w:3.2,h:0.7,fontSize:14 });
  if(i<2) s.addShape(pres.shapes.CHEVRON,{ x:x+3.85,y:3.12,w:0.2,h:0.32, fill:{color:LG}, line:{color:LG} }); });
big(s,0.6,4.85,5.5,'+10.200','đơn mỗi tháng, tương đương +11% số đơn của 18-24 (hiện ~95.300 đơn/tháng)');
T(s,[{text:'Guardrail chống mua bốc đồng',options:{bold:true,color:NV,breakLine:true}},{text:'Tỷ lệ hủy đơn 24h (hiện 5,9%), tỷ lệ trả hàng và giá trị giỏ không bị đội lên bằng món mới.'}],{ x:6.7,y:5.0,w:6.0,h:1.6,fontSize:16 });

// 9 Solutions
s=content('Đề xuất: minh bạch phí ship ngay, gom đơn từ wishlist làm chính',3);
const sol=[['A','Minh bạch phí ship từ trang sản phẩm','Hiện tổng tiền đã gồm ship và số tiền còn thiếu để freeship trước khi thêm giỏ.','Quick win · effort thấp',true],
 ['B','Gom đơn từ món đã lưu','Giỏ dưới 200k → gợi ý gộp món đã có trong wishlist hoặc giỏ cũ. Không gợi ý món mới.','Tính năng chính · wishlist có tỷ lệ thêm giỏ cao nhất (15,9%)',true],
 ['C','Ship tiết kiệm / nhận tại điểm','Giao chậm hơn với phí thấp hơn cho giỏ nhỏ.','Phase 2 · phụ thuộc nhánh Logistics',false],
 ['D','Trợ giá freeship cho 18-24','Voucher freeship hoặc hạ ngưỡng cho giỏ nhỏ.','Không ưu tiên · tốn chi phí, voucher đã dùng nhiều',false]];
sol.forEach((r,i)=>{ const x=0.6+(i%2)*6.15, y=1.95+Math.floor(i/2)*2.2, w=5.95; s.addShape(pres.shapes.RECTANGLE,{ x,y,w,h:2.0, fill:{color:r[4]?TINT:BG}, line:{color:r[4]?TINT:BG} });
  s.addShape(pres.shapes.OVAL,{ x:x+0.25,y:y+0.25,w:0.6,h:0.6, fill:{color:r[4]?OR:GR}, line:{color:r[4]?OR:GR} });
  T(s,r[0],{ x:x+0.25,y:y+0.25,w:0.6,h:0.6,fontSize:18,bold:true,color:'FFFFFF',align:'center',valign:'middle' });
  T(s,r[1],{ x:x+1.05,y:y+0.25,w:w-1.3,h:0.45,fontSize:17,bold:true,color:r[4]?OR:NV });
  T(s,r[2],{ x:x+1.05,y:y+0.75,w:w-1.3,h:0.75,fontSize:14 });
  T(s,r[3],{ x:x+1.05,y:y+1.5,w:w-1.3,h:0.4,fontSize:12,italic:true,color:MUTE }); });
so(s,'Giảm gánh phí ship bằng nhu cầu có sẵn, không countdown, không ép mua thêm (brief trang 18).');

(async()=>{ await pres.writeFile({ fileName:'Shopee_ExecSummary_VN.pptx' }); await applyTheme('Shopee_ExecSummary_VN.pptx',THEME); console.log('done'); })();
