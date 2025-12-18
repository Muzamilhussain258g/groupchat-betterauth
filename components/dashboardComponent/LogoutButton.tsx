"use client"
import { authClient } from '@/lib/auth-client';
import { redirect } from 'next/navigation';
import React from 'react'
import { Button } from '../ui/button';

const LogoutButton = () => {
     const logOut = async () => {
            await authClient.signOut({
                fetchOptions: {
                    onSuccess: () => {
                        redirect("/sign-in")
                    },
                },
            });
        }
  return (
    <Button onClick={logOut}>Logout</Button>
  )
}

export default LogoutButton