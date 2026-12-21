"use client";
import Image from "next/image";
import Link from "next/link";
import logo from "../../public/assets/Wanderlast.png";
import { authClient } from "@/lib/auth-client";
import { UserAvatar } from "./UserAvatar";

const Navbar = () => {

  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <div>
      <nav className="flex gap-4 items-center justify-between p-5 bg-white">
        <ul className="flex gap-4 items-center">
          <li>
            <Link href={`/`}>Home</Link>
          </li>
          <li>
            <Link href={`/destinations`}>Destination</Link>
          </li>
          <li>
            <Link href={`/myBookings`}>My booking</Link>
          </li>
          <li>
            <Link href={`/add-destination`}>Add Destination</Link>
          </li>
        </ul>
        <div>
          <Image src={logo} alt="logo" height={200} width={200}></Image>
        </div>
        <ul className="flex gap-4 items-center">
          {user ? (
            <li>
              <div ><UserAvatar user={user}/></div>
            </li>
          ) : (
            <>
              <li>
                <Link href={`/signIn`}>Sign in</Link>
              </li>
              <li>
                <Link href={`/signUp`}>Sing up</Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
