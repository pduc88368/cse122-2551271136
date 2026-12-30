const titles='Bốn mùa|Hành trình Trung Hoa|Vịnh Hạ Long|Thành phố Đà Nẵng|Hoa tươi Nhân Ái|Các món ngon Hà Nội|Khuyến mãi Double Rich|Ai? Cái gì? Ở đâu?|Hồ sơ cá nhân|Liên hệ với chúng tôi|Thư viện ảnh Việt Nam|Lịch vạn niên|Đồng hồ điện tử|6 kỳ quan thiên nhiên Việt Nam|Máy tính bỏ túi|Danh sách việc cần làm|Đăng ký tài khoản|Bông điên điển|Mũi Né|Hiệu ứng ảnh|Hệ thống bài tập Web|Chế độ tối và sáng|Thư viện ảnh nghệ thuật|Bảng giá khóa học|Khám phá Việt Nam|Đăng ký câu lạc bộ Web|Danh lam thắng cảnh|Khám phá điểm đến|Bảng kết quả học tập|Bảng điều khiển quản trị'.split('|')
const groups=['Tất cả','HTML & CSS','JavaScript','Bootstrap']
const colors=['',['#06655b','#dcf7ee'],['#774500','#fff1ce'],['#6136ab','#f0eaff']]
const $=id=>document.getElementById(id)
const pad=n=>String(n).padStart(2,'0')
const key=n=>'ex'+pad(n)
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()
let group=0
groups.forEach((g,i)=>{
 const button=document.createElement('button')
 button.textContent=g
 button.onclick=()=>{group=i;render()}
 $('filters').append(button)
})
function render(){
 const query=normalize($('search').value)
 Array.from($('filters').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(group===i)))
 $('grid').replaceChildren()
 titles.forEach((title,i)=>{
  const n=i+1,category=n>=25?3:[12,13,14,15,16,17,20,22].includes(n)?2:1
  if(group && group!==category)return
  if(!normalize('Bài '+pad(n)+' '+key(n)+' '+title+' '+groups[category]).includes(query)&&Number(query)!==n)return
  const card=document.createElement('a')
  card.className='card'
  card.href='#'+key(n)
  card.style.setProperty('--ink',colors[category][0])
  card.style.setProperty('--bg',colors[category][1])
  card.innerHTML='<span>BÀI '+pad(n)+'</span><strong>'+title+'</strong><em>'+groups[category]+'</em>'
  $('grid').append(card)
 })
 const total=$('grid').childElementCount
 $('count').textContent=total+' / 30 bài'
 $('empty').hidden=!!total
}
$('search').oninput=render
$('reset').onclick=()=>{group=0;$('search').value='';render()}
const frame=document.querySelector('iframe')
function show(){
 const id=location.hash.slice(1),project=id==='chemstudio',n=titles.findIndex((_,i)=>key(i+1)===id)+1
 $('viewer').hidden=!n&&!project
 document.querySelector('main').inert=document.querySelector('header').inert=!$('viewer').hidden
 if($('viewer').hidden){frame.removeAttribute('src');document.title='CSE122 · Thực hành lập trình Web';return}
 $('caption').textContent=project?'ChemStudio':'Bài '+pad(n)+' · '+titles[n-1]
 document.title=$('caption').textContent+' | CSE122'
 $('prev').hidden=project||n===1
 $('next').hidden=project||n===30
 $('prev').href='#'+key(n-1)
 $('next').href='#'+key(n+1)
 $('back').href=project?'#':'#bai-tap'
 $('open').href=(project?'DO%20AN':id)+'/index.html'
 frame.src=$('open').href
}
window.addEventListener('hashchange',show)
render()
show()
