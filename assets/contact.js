const form = document.querySelector('#contact-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Keystone Digital Holdings inquiry');
  const body = encodeURIComponent([
    'Name: ' + data.get('name'),
    'Company: ' + data.get('company'),
    'Role: ' + data.get('role'),
    'Interest: ' + data.get('interest'),
  ].join('\n'));

  location.href = 'mailto:boone.carlson@keystonedigitalholdingsgroup.com?subject=' + subject + '&body=' + body;
});

form.hidden = false;
