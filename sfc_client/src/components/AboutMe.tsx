import Sidebar from "./SideBar";


function AboutMe() {
  return (
    <div>
      <Sidebar />

      <div className="mainBody">
        <h5>About Me</h5>

        <p>Page is under Construction</p>

        <p style={{marginTop: "5%" }}>
          To know more about me, Please visit: &nbsp;:&nbsp;
          <a href="https://sites.google.com/view/husnulabid26/">Husnul Abid</a>
        </p>

      </div>
    </div>
  );
}

export default AboutMe;
