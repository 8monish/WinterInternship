import Profile from './Profile.jsx'
function Navbar({ username }) {
  return (
    <>
      <Profile username={username} />
    </>
    )
}
export default Navbar