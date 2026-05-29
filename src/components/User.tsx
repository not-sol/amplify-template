import { useAuthenticator } from "@aws-amplify/ui-react";

export default function User() {
  const { user, signOut } = useAuthenticator();
  const username = user?.signInDetails?.loginId;

  return (
    <div className="user-container">
      <h1>Hi, {username}</h1>
      <button onClick={signOut}>Sign Out</button>
    </div>
  )
}
