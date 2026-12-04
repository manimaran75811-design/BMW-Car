document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  if(toggle&&nav) toggle.addEventListener('click',()=>nav.classList.toggle('open'));
  document.querySelectorAll('.contact-form').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const status=form.querySelector('.form-status');
      if(status) status.textContent='Thank you! This demo form is not connected to a database. Please contact the showroom directly to complete your enquiry.';
      form.reset();
    });
  });
});