const translations = {
    en: {
        home: 'Home',
        about: 'sholqami',
        services: 'Services',
        portfolio: 'Portfolio',
        contact: 'Contact Us',
        quote: 'Get Quotation',
        aboutSubtitle: 'sholqami',
        aboutHeading: 'Start of our agency',
        aboutDesc: 'Founded in 2010, sholqami started as a small creative studio with a passion for design. Over the years, we have grown into a professional and dominant force in the digital agency field, delivering innovative solutions to our clients worldwide.',
        creativeDesign: 'Creative Design',
        branding: 'Branding and Strategy',
        webDev: 'Web Development',
        digitalMarketing: 'Digital Marketing',
        seo: 'SEO Optimization',
        teamManagement: 'Team Management',
        portfolioTitle: 'Our Portfolio',
        teamTitle: 'Meet the Team',
        engMohamed: 'Engineer Mohamed Nadi',
        programmer: 'Programmer',
        engAbdurrahman: 'Engineer Abdurrahman',
        graphicDesigner: 'Graphic Designer',
        ahmedHassan: 'Ahmed Hassan',
        projectManager: 'Project Manager',
        saraAli: 'Sara Ali',
        frontendDeveloper: 'Frontend Developer',
        contactTitle: 'Contact Us',
        getInTouch: 'Get In Touch',
        contactDesc: 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
        address: 'Minya',
        phone: '+02 01030056881',
        email: 'Mohamed@sholqami.com',
        followUs: 'Follow Us',
        yourName: 'Your Name',
        yourEmail: 'Your Email',
        yourMessage: 'Your Message',
        sendMessage: 'Send Message',
        profileTitle: 'Engineer Mohamed Nadi',
        profileSubtitle: 'Programmer',
        aboutMeTitle: 'About Me',
        aboutMeDesc: 'I am a passionate programmer with a focus on web development and software engineering.',
        age: 'Age: 20',
        education: 'Studying at Faculty of Computers and Information',
        certificates: 'Certificates from Route Academy',
        skillsTitle: 'Skills',
        html: 'HTML',
        css: 'CSS',
        javascript: 'JavaScript',
        python: 'Python',
        react: 'React',
        databases: 'Databases',
        notificationsEnabled: 'Notifications Enabled',
        notificationsDisabled: 'Notifications Disabled',
        enableNotifications: 'Enable Notifications',
        disableNotifications: 'Disable Notifications',
        notificationsNotSupported: 'Notifications not supported in this browser'
    },
    ar: {
        home: 'الرئيسية',
        about: 'شولقامي',
        services: 'الخدمات',
        portfolio: 'الأعمال',
        contact: 'اتصل بنا',
        quote: 'احصل على عرض سعر',
        aboutSubtitle: 'شولقامي',
        aboutHeading: 'بداية وكالتنا',
        aboutDesc: 'تأسست شولقامي في عام 2010 كاستوديو إبداعي صغير شغوف بالتصميم. على مر السنين، نمت لتصبح قوة مهنية ومهيمنة في مجال الوكالات الرقمية، تقدم حلولاً مبتكرة لعملائها في جميع أنحاء العالم.',
        creativeDesign: 'التصميم الإبداعي',
        branding: 'العلامة التجارية والاستراتيجية',
        webDev: 'تطوير الويب',
        digitalMarketing: 'التسويق الرقمي',
        seo: 'تحسين محركات البحث',
        teamManagement: 'إدارة الفريق',
        portfolioTitle: 'أعمالنا',
        teamTitle: 'تعرف على الفريق',
        engMohamed: 'المهندس محمد نادي',
        programmer: 'مبرمج',
        engAbdurrahman: 'المهندس عبدالرحمن',
        graphicDesigner: 'مصمم جرافيك',
        ahmedHassan: 'أحمد حسن',
        projectManager: 'مدير مشاريع',
        saraAli: 'سارة علي',
        frontendDeveloper: 'مطور واجهات أمامية',
        contactTitle: 'اتصل بنا',
        getInTouch: 'تواصل معنا',
        contactDesc: 'نحن نحب أن نسمع منك. أرسل لنا رسالة وسنرد عليك في أقرب وقت ممكن.',
        address: 'المنيا',
        phone: '+02 01030056881',
        email: 'Mohamed@sholqami.com',
        followUs: 'تابعنا',
        yourName: 'اسمك',
        yourEmail: 'بريدك الإلكتروني',
        yourMessage: 'رسالتك',
        sendMessage: 'إرسال الرسالة',
        profileTitle: 'المهندس محمد نادي',
        profileSubtitle: 'مبرمج',
        aboutMeTitle: 'نبذة عني',
        aboutMeDesc: 'أنا مبرمج شغوف بالتركيز على تطوير الويب وهندسة البرمجيات.',
        age: 'العمر: 20',
        education: 'يدرس في كلية الحاسبات والمعلومات',
        certificates: 'شهادات من أكاديمية روت',
        skillsTitle: 'المهارات',
        html: 'HTML',
        css: 'CSS',
        javascript: 'JavaScript',
        python: 'Python',
        react: 'React',
        databases: 'قواعد البيانات'
    }
};

function switchLanguage(lang) {
    // Save language preference to localStorage
    localStorage.setItem('sholqami_lang', lang);
    
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update navigation
    document.querySelector('a[href="#home"]').textContent = translations[lang].home;
    document.querySelector('a[href="#about"]').textContent = translations[lang].about;
    document.querySelector('a[href="#services"]').textContent = translations[lang].services;
    document.querySelector('a[href="#portfolio"]').textContent = translations[lang].portfolio;
    document.querySelector('a[href="#contact"]').textContent = translations[lang].contact;
    document.querySelector('.btn-quote').textContent = translations[lang].quote;

    // Update home button text
    const homeBtn = document.querySelector('#home-btn');
    if (homeBtn) {
        homeBtn.querySelector('.logo-bottom-text').textContent = translations[lang].home;
        homeBtn.querySelector('.bottom-text').textContent = translations[lang].home;
    }

    // Update about button text
    const aboutBtn = document.querySelector('#about-btn');
    if (aboutBtn) {
        aboutBtn.querySelector('.logo-bottom-text').textContent = translations[lang].about;
        aboutBtn.querySelector('.bottom-text').textContent = translations[lang].about;
    }

    // Update about section
    document.querySelector('.about h2').textContent = translations[lang].aboutSubtitle;
    document.querySelector('.about h3').textContent = translations[lang].aboutHeading;
    document.querySelector('.about p').textContent = translations[lang].aboutDesc;

    // Update services
    const serviceItems = document.querySelectorAll('.service-item h4');
    serviceItems[0].textContent = translations[lang].creativeDesign;
    serviceItems[1].textContent = translations[lang].branding;
    serviceItems[2].textContent = translations[lang].webDev;
    serviceItems[3].textContent = translations[lang].digitalMarketing;
    serviceItems[4].textContent = translations[lang].seo;
    serviceItems[5].textContent = translations[lang].teamManagement;

    // Update portfolio title
    document.querySelector('.portfolio h2').textContent = translations[lang].portfolioTitle;

    // Update team title
    document.querySelector('.team h2').textContent = translations[lang].teamTitle;

    // Update team members
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers[0].querySelector('h4').textContent = translations[lang].engMohamed;
    teamMembers[0].querySelector('p').textContent = translations[lang].programmer;
    teamMembers[1].querySelector('h4').textContent = translations[lang].engAbdurrahman;
    teamMembers[1].querySelector('p').textContent = translations[lang].graphicDesigner;
    teamMembers[2].querySelector('h4').textContent = translations[lang].ahmedHassan;
    teamMembers[2].querySelector('p').textContent = translations[lang].projectManager;
    teamMembers[3].querySelector('h4').textContent = translations[lang].saraAli;
    teamMembers[3].querySelector('p').textContent = translations[lang].frontendDeveloper;

    // Update contact section
    const contactInfoH2 = document.querySelector('.contact-info h2');
    if (contactInfoH2) contactInfoH2.textContent = translations[lang].getInTouch;

    const contactInfoP = document.querySelector('.contact-info p');
    if (contactInfoP) contactInfoP.textContent = translations[lang].contactDesc;

    const infoItems = document.querySelectorAll('.info-item span');
    if (infoItems[0]) infoItems[0].textContent = translations[lang].address;
    if (infoItems[1]) infoItems[1].textContent = translations[lang].phone;
    if (infoItems[2]) infoItems[2].textContent = translations[lang].email;

    const socialMediaH3 = document.querySelector('.social-media h3');
    if (socialMediaH3) socialMediaH3.textContent = translations[lang].followUs;

    const nameInput = document.querySelector('#name');
    if (nameInput) nameInput.placeholder = translations[lang].yourName;

    const emailInput = document.querySelector('#email');
    if (emailInput) emailInput.placeholder = translations[lang].yourEmail;

    const messageTextarea = document.querySelector('#message');
    if (messageTextarea) messageTextarea.placeholder = translations[lang].yourMessage;

    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) submitBtn.textContent = translations[lang].sendMessage;

    // Update footer
    const footerInfoH3 = document.querySelector('.footer-info h3');
    if (footerInfoH3) footerInfoH3.textContent = translations[lang].aboutSubtitle;

    const footerInfoP = document.querySelector('.footer-info p');
    if (footerInfoP) footerInfoP.textContent = translations[lang].aboutDesc;

    const footerLinksH4 = document.querySelector('.footer-links h4');
    if (footerLinksH4) footerLinksH4.textContent = translations[lang].portfolioTitle;

    const footerSocialH4 = document.querySelector('.footer-social h4');
    if (footerSocialH4) footerSocialH4.textContent = translations[lang].followUs;

    // Update profile page elements
    const profileTitle = document.getElementById('profile-title');
    if (profileTitle) profileTitle.textContent = translations[lang].profileTitle;

    const profileSubtitle = document.getElementById('profile-subtitle');
    if (profileSubtitle) profileSubtitle.textContent = translations[lang].profileSubtitle;

    const aboutMeTitle = document.getElementById('about-title');
    if (aboutMeTitle) aboutMeTitle.textContent = translations[lang].aboutMeTitle;

    const aboutMeDesc = document.getElementById('about-desc');
    if (aboutMeDesc) aboutMeDesc.textContent = translations[lang].aboutMeDesc;

    const ageSpan = document.getElementById('age');
    if (ageSpan) ageSpan.textContent = translations[lang].age;

    const educationSpan = document.getElementById('education');
    if (educationSpan) educationSpan.textContent = translations[lang].education;

    const certificatesSpan = document.getElementById('certificates');
    if (certificatesSpan) certificatesSpan.textContent = translations[lang].certificates;

    const skillsTitle = document.getElementById('skills-title');
    if (skillsTitle) skillsTitle.textContent = translations[lang].skillsTitle;

    // Update skills
    const htmlElement = document.getElementById('html');
    if (htmlElement) htmlElement.textContent = translations[lang].html;

    const cssElement = document.getElementById('css');
    if (cssElement) cssElement.textContent = translations[lang].css;

    const javascriptElement = document.getElementById('javascript');
    if (javascriptElement) javascriptElement.textContent = translations[lang].javascript;

    const pythonElement = document.getElementById('python');
    if (pythonElement) pythonElement.textContent = translations[lang].python;

    const reactElement = document.getElementById('react');
    if (reactElement) reactElement.textContent = translations[lang].react;

    const databasesElement = document.getElementById('databases');
    if (databasesElement) databasesElement.textContent = translations[lang].databases;

    // Update active button
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');
    document.getElementById('lang-ar').classList.toggle('active', lang === 'ar');
}

// Event listeners
document.getElementById('lang-en').addEventListener('click', () => switchLanguage('en'));
document.getElementById('lang-ar').addEventListener('click', () => switchLanguage('ar'));

// Load saved language preference from localStorage
const savedLang = localStorage.getItem('sholqami_lang') || 'en';
switchLanguage(savedLang);

// Portfolio Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('portfolioModal');
    const modalImg = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalDetails = document.getElementById('modalDetails');
    const closeBtn = document.querySelector('.modal .close-btn');
    
    // Get all portfolio items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    // Add click event to each portfolio item
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            const description = this.getAttribute('data-description');
            const details = this.getAttribute('data-details');
            const image = this.getAttribute('data-image');
            
            modalImg.src = image;
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modalDetails.textContent = details;
            
            modal.style.display = 'block';
        });
    });
    
    // Close modal when clicking the close button
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside the modal content
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});
