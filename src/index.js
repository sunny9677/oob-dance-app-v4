// 샘플은 모두 가상 데이터
const SAMPLE={
 hall:[{title:'[샘플] 댄스장',region:'부산',address:'가상 주소 6'}],
 club:[{title:'[샘플] 댄스 동호회',region:'서울'}],
 shop:[{title:'[샘플] 댄스화 매장',region:'대구',address:'가상 주소 7'}],
 job:[{title:'[샘플] 라틴 파트너 구합니다',region:'부산'}],
 party:[{title:'[샘플] 토요 라틴 파티',region:'서울',event_date:'2027-01-09',address:'가상 주소 1',phone:''},{title:'[샘플] 일요 사교댄스 모임',region:'부산',event_date:'2027-01-10',address:'가상 주소 2',phone:''}],
 contest:[{title:'[샘플] 신년 댄스스포츠 대회',region:'대전',event_date:'2027-01-23',address:'가상 주소 3',phone:''}],
 academy:[{title:'[샘플] 가나다 댄스학원',category:'댄스학원',region:'부산',address:'가상 주소 4',phone:''},{title:'[샘플] 라마 콜라텍',category:'콜라텍',region:'서울',address:'가상 주소 5',phone:''}]};
export default{async fetch(req,env){
 const u=new URL(req.url),type=u.searchParams.get('type');
 if(u.pathname!=='/api/list'||!Object.hasOwn(SAMPLE,type))return new Response('Not found',{status:404});
 if(!env.OOB_API)return Response.json({sample:true,items:SAMPLE[type]});
 try{const r=await fetch(`${env.OOB_API}?type=${type}`,{cf:{cacheTtl:300,cacheEverything:true}});
  if(!r.ok)throw 0;const d=await r.json();return Response.json({items:d.items})}
 catch{return Response.json({error:'oob.kr 정보를 가져오지 못했습니다',items:[]},{status:502})}
}};
