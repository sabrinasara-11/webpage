

function toggleFaq(clickedRow) {

    const answer = clickedRow.nextElementSibling;

    const arrow = clickedRow.querySelector('.arrow-icon');

    if (answer.classList.contains('hidden')) {
        
        answer.classList.remove('hidden');
      
        arrow.classList.add('rotate-180');
    } else {
        
        answer.classList.add('hidden');
       
        arrow.classList.remove('rotate-180');
    }

}

