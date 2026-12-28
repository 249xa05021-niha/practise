function showPortfolio()
{
    document.getElementById("home").style.display="none";
    document.getElementById("menu").style.display="block";
}
function showPage(page)
{
    document.getElementById("menu").style.display="none";
    document.getElementById("details").style.display="block";
    let c=document.getElementById("content");
    if(page=="about")
    {
         content.innerHTML = `
            <h1>About Me</h1>
            <p>Hello! I am Niharika.</p>
            <p>I am a CSE student interested in
            Web Development and Cybersecurity.</p>
            <p>I enjoy learning new technologies
            and improving my programming skills.</p>
        `;
    }

    else if(page == "projects")
    {
        content.innerHTML = `
            <h1>My Projects</h1>
            <h3>Portfolio Website</h3>
            <p>Personal website using HTML, CSS and JavaScript.</p>

            <h3>Student Management System</h3>
            <p>A project for managing student information.</p>
        `;
    }

    else if(page == "skills")
    {
        content.innerHTML = `
            <h1>My Skills</h1>
            <p>HTML</p>
            <p>CSS</p>
            <p>JavaScript</p>
            <p>Python</p>
            <p>Java</p>
            <p>Cybersecurity Fundamentals</p>
        `;
    }

    else if(page == "education")
    {
        content.innerHTML = `
            <h1>My Education</h1>
            <h3>Engineering</h3>
            <p>Computer Science and Engineering</p>
            <p>College: Add your college name</p>

            <h3>Intermediate</h3>
            <p>Add your college details</p>

            <h3>Schooling</h3>
            <p>Add your school details</p>
        `;
    }

    else if(page == "achievements")
    {
        content.innerHTML = `
            <h1>Achievements</h1>
            <p>Add your certifications here.</p>
            <p>Add your workshops and achievements here.</p>
        `;
    }
}


function goBack()
{
    document.getElementById("details").style.display = "none";

    document.getElementById("menu").style.display = "block";
}