(function(){
  var toggle=document.querySelector('.menu-toggle');
  var nav=document.querySelector('.site-header nav');
  if(toggle&&nav){
    toggle.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
    });
  }
  var forms=document.querySelectorAll('form[data-demo-form]');
  Array.prototype.forEach.call(forms,function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var status=form.querySelector('.form-status');
      if(status){status.textContent='Grazie, la richiesta è stata registrata. Ti ricontatteremo al più presto.';status.hidden=false;}
      form.reset();
    });
  });
})();