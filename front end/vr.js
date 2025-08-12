/*const API_URL = "http://localhost:4000/programme";
const programmeList = document.getElementById("programmeList");
const programmeForm = document.getElementById("programmeForm");
function afficherProgrammes() {
 axios.get(API_URL)
    .then(res =>{
      const Programmes=res.data;
      const list= document.getElementById('li');
      list.innerHTML=*/
const programme=document.querySelector(".programme")
function afficher(){ 
axios.get("http://localhost:4000/programme").then(res=>
    res.data.forEach(element => {
      
  programme.innerHTML=" ";
       let div=document.createElement("div")
       div.classList.add("card") 
       div.innerHTML=`
        <p class="card-Titre">${element.Titre}</p>
          <p class="card-Description">${element.Description}</p>
          <p class="card-Durée">${element.Durée}</p>
           <p class="card-Compétences">${element.Compétences}</p>`
       programme.appendChild(div);
    })
)
}afficher()
const form=document.getElementById("programmeForm")
form.addEventListener("submit",function(event){ 
const nouveauCarde = {
  Titre: form.Titre.value,
  Description: form.Description.value,
 Durée: form.Durée.value,
  Compétences: form.Compétences.value,
}
axios.post('http://localhost:4000/programme',nouveauCarde).then(res=>res.data)
afficher()
event.preventDefault();  
})


  
