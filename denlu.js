export default {
async fetch(x){

//跨域请求头
const gohomel = {
"Access-Control-Allow-Origin": "*",
"Access-Control-Allow-Methods": "POST, OPTIONS",
"Access-Control-Allow-Headers": "Content-Type",
"Content-Type": "application/json"
};

if (x.method === "OPTIONS") {
return new Response("wtf",{headers : gohomel});};

if (x.method === "POST") {
try{
let body = await x.json();
let useweb = body.xioyima;

//校验登录码
if (useweb == "123456789012") {
return new Response(JSON.stringify({
success : true,
message : "校验成功，正在尝试登录中"
}),{headers:gohomel});
} else {
return new Response(JSON.stringify({
success : false,
message : "校验码错误，请重新输入"
}),{headers:gohomel});
}  //拆包失败
} catch(error){
return new Response(JSON.stringify({
  success: false,
  message: "服务器解析出错"
}), { status: 500, headers: gohomel });
}



}


}




}



  

