 document.addEventListener('DOMContentLoaded', function() {
        const serviceLinks = document.querySelectorAll('a[href^="#"]');
        const serviceSections = document.querySelectorAll('section[id]');
        
        // Hide all detailed service sections initially
        serviceSections.forEach(section => {
            if (section.id !== 'services' && section.id !== 'contact') {
                section.classList.add('hidden');
            }
        });
        
        // Show services overview by default
        document.getElementById('services').classList.remove('hidden');
        
        // Handle service link clicks
        serviceLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href').substring(1);
                
                if (targetId === 'services') {
                    // Show services overview
                    serviceSections.forEach(section => {
                        if (section.id === 'services') {
                            section.classList.remove('hidden');
                            // Scroll to top of services
                            window.scrollTo({
                                top: section.offsetTop - 100,
                                behavior: 'smooth'
                            });
                        } else if (section.id !== 'contact') {
                            section.classList.add('hidden');
                        }
                    });
                } else if (targetId && document.getElementById(targetId)) {
                    // Show specific service
                    serviceSections.forEach(section => {
                        if (section.id === targetId) {
                            section.classList.remove('hidden');
                            // Scroll to the service section
                            window.scrollTo({
                                top: section.offsetTop - 100,
                                behavior: 'smooth'
                            });
                        } else if (section.id !== 'services' && section.id !== 'contact') {
                            section.classList.add('hidden');
                        }
                    });
                }
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(navLink => {
                    navLink.classList.remove('nav-active');
                });
                
                if (this.classList.contains('nav-link')) {
                    this.classList.add('nav-active');
                }
            });
        });
        
        // Handle back buttons in service pages
        const backButtons = document.querySelectorAll('a[href="#services"]');
        backButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                serviceSections.forEach(section => {
                    if (section.id === 'services') {
                        section.classList.remove('hidden');
                        window.scrollTo({
                            top: section.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    } else if (section.id !== 'contact') {
                        section.classList.add('hidden');
                    }
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(navLink => {
                    navLink.classList.remove('nav-active');
                    if (navLink.textContent.includes('خدماتنا')) {
                        navLink.classList.add('nav-active');
                    }
                });
            });
        });
        
        // Handle contact nav link
        const contactNavLinks = document.querySelectorAll('.nav-link[href="#contact"]');
        contactNavLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Show contact section, hide others
                serviceSections.forEach(section => {
                    if (section.id === 'contact') {
                        section.classList.remove('hidden');
                        window.scrollTo({
                            top: section.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    } else if (section.id !== 'services') {
                        section.classList.add('hidden');
                    }
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(navLink => {
                    navLink.classList.remove('nav-active');
                });
                this.classList.add('nav-active');
            });
        });
    });