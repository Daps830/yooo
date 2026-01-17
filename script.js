// Basic interactions: form handling and year fill
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const year = document.getElementById('year');
  year.textContent = new Date().getFullYear();

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(form);
    const payload = {
      name: data.get('name'),
      email: data.get('email'),
      message: data.get('message'),
      time: new Date().toISOString()
    };
    // Save to localStorage as a lightweight demo of "submission"
    const submissions = JSON.parse(localStorage.getItem('cc_submissions') || '[]');
    submissions.push(payload);
    localStorage.setItem('cc_submissions', JSON.stringify(submissions));

    status.textContent = 'Thanks! We received your message.';
    form.reset();
    setTimeout(()=> status.textContent = '', 5000);
  });
});
