
    const navLinks = document.querySelectorAll('.navbar ul li a');

    navLinks.forEach(link => {
        link.addEventListener('click', function () {

            // Remove active from all
            navLinks.forEach(l => l.classList.remove('active'));

            // Add active on clicked one
            this.classList.add('active');
        });
    });

