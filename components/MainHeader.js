'use client'
import Link from 'next/link'
 import logoImg from '../assets/logo.png'
 import classes from './main-header.module.css'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
 const MainHeader = () => {
const path = usePathname()
   return (
     <header className={classes.header}>
        <Link className={classes.logo} href={"/"}>

        <Image src={logoImg} alt='Next  Level Food' priority/>
         NextLevel Food
         
        </Link>

        <nav className={classes.nav}>
            <ul>
                <li>
                    <Link className={path.startsWith('/meals') ? classes.active : null} href={"/meals"}>Browse Meals</Link>
                </li>

                <li>
                    <Link className={path === '/community' ? classes.active : null} href={"/community"}>Foodies Community</Link>
                </li>
            </ul>
        </nav>
     </header>
   )
 }
 
 export default MainHeader
 