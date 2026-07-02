import axios from 'axios';
const TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzE1MDM2QG5lYy5lZHUuaW4iLCJleHAiOjE3ODI5NzA0OTMsImlhdCI6MTc4Mjk2OTU5MywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImExZDlhOWY0LTFiMjgtNDYwNS04OTdkLTJiNjljNzE4NGFlYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InlvZ2VzaHdhcmkgZCIsInN1YiI6IjVlNTM5M2Q2LTdiOGYtNDk3NC05OGE3LTFmNWM5ODlkOGRjMyJ9LCJlbWFpbCI6IjIzMTUwMzZAbmVjLmVkdS5pbiIsIm5hbWUiOiJ5b2dlc2h3YXJpIGQiLCJyb2xsTm8iOiIyMzE1MDM2IiwiYWNjZXNzQ29kZSI6IkVSelV5eCIsImNsaWVudElEIjoiNWU1MzkzZDYtN2I4Zi00OTc0LTk4YTctMWY1Yzk4OWQ4ZGMzIiwiY2xpZW50U2VjcmV0IjoibU56QWR4YVFoaktlUXpZcSJ9.a7Un4dXLDUbQF8V2zZruw-6sNpnZ2aPFk7qEBN297bE";
export async function log(stack,level,packageName,message){
    try{
        const response=await axios.post('http://4.224.186.213/evaluation-service/logs',{
            stack,
            level,
            package:packageName,
            message:message
        },{
            headers:{
                'Authorization':`Bearer ${TOKEN}`,
                'Content-Type':'application/json'
            }
        }
        );
        console.log('Log sent successfully:', response.data);
    }
    catch(error){
        console.error('Error sending log:', error);
    }
}