import { Button } from '@/components/ui/button'
import { redirect } from 'next/navigation'
import React from 'react'
import { authClient } from "@/lib/auth-client" // import the auth client
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import LogoutButton from '@/components/dashboardComponent/LogoutButton'

const Dashboard = async () => {
    const session = await auth.api.getSession({
        headers: await headers() // you need to pass the headers object.
    })
    if (!session) {
        redirect("sign-in")
    }

    return (
        <>
            <div>Dashboard</div>
            <LogoutButton />
        </>
    )
}

export default Dashboard