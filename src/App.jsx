import React from 'react'
//import Card from './Components/Card'
import Card from './Components/Card.jsx';
const App = () => {
const jobOpenings = [
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/master/pass/google-logo.jpg",
    companyName: "Google",
    jobRole: "Data Analyst",
    datePosted: "3 days ago",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    jobRole: "Machine Learning Engineer",
    datePosted: "1 week ago",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$85/hour",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://cdn0.iconfinder.com/data/icons/most-usable-logos/120/Amazon-512.png",
    companyName: "Amazon",
    jobRole: "Frontend Developer",
    datePosted: "5 days ago",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$55/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    jobRole: "UI/UX Designer",
    datePosted: "2 weeks ago",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    jobRole: "Backend Software Engineer",
    datePosted: "6 days ago",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$78/hour",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    jobRole: "Cloud Infrastructure Engineer",
    datePosted: "4 days ago",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$60/hour",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    jobRole: "Automation Test Engineer",
    datePosted: "1 week ago",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    jobRole: "AI Research Scientist",
    datePosted: "2 days ago",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$90/hour",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/spotify.com",
    companyName: "Spotify",
    jobRole: "Data Engineer",
    datePosted: "1 week ago",
    tag1: "Part-time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Stockholm, Sweden"
  },
  {
    brandLogo: "https://brandlogos.net/wp-content/uploads/2014/10/adobe-logo-2017.png",
    companyName: "Adobe",
    jobRole: "Graphic Designer",
    datePosted: "3 days ago",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: "$38/hour",
    location: "San Jose, USA"
  }
];



  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,idx){

        return <div key={idx}>
           <Card brandLogo={elem.brandLogo} jobRole={elem.jobRole} companyname={elem.companyName} datePosted={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem. location}/>
        </div>
      })}
    </div>
  )
}

export default App