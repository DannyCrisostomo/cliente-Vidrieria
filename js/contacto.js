document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('local-contact-form');
  const note=document.getElementById('form-note');
  if(!form)return;
  form.addEventListener('submit',(event)=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    note.textContent='Los datos se validaron correctamente, pero todavía no se enviaron. Conecta un servicio de correo o backend para recibir las consultas.';
  });
});
