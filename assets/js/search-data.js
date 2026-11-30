// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/hossamamer.github.io/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Peer-reviewed work, preprints, theses, and research output.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/hossamamer.github.io/publications/";
          },
        },{id: "nav-post-training-gallery",
          title: "Post-training Gallery",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/hossamamer.github.io/post-training/";
          },
        },{id: "nav-talks-and-events",
          title: "Talks and Events",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/hossamamer.github.io/talks/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Graduate curriculum design, lab instruction, and teaching assistantships at GUC and the University of Waterloo.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/hossamamer.github.io/teaching/";
          },
        },{id: "nav-leadership-and-mentorship",
          title: "Leadership and Mentorship",
          description: "Leading research and product teams, and supervising students.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/hossamamer.github.io/mentorship/";
          },
        },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=X00oeQQAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/hossam-amer-23b9329b", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-1136-227X", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/Hossam_Amer12", "_blank");
        },
      },{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.org/pid/32/10616", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%6F%73%73%61%6D.%61%6D%65%72%31%32@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/HossamAmer12", "_blank");
        },
      },];
