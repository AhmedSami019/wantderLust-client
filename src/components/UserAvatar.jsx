"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  ArrowRightFromSquare,
  Gear,
  Persons,
} from "@gravity-ui/icons";
import { Avatar, Button, Dropdown, Label, Modal } from "@heroui/react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export function UserAvatar({ user }) {
  const { name, email, image } = user;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const handleSignOut = async () => {
    try {
      setIsLoading(true);

      const { data, error } = await authClient.signOut();

      if (error) {
        toast.error("Failed to sign out");
        return;
      }

      if (data?.success) {
        toast.info("Sign out successful");
        setIsModalOpen(false);
        router.push("/signIn");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Dropdown>
        <Dropdown.Trigger className="rounded-full">
          <Avatar>
            <Avatar.Image alt={name} src={image} />
            <Avatar.Fallback delayMs={600}>JD</Avatar.Fallback>
          </Avatar>
        </Dropdown.Trigger>

        <Dropdown.Popover>
          <div className="px-3 pt-3 pb-1">
            <div className="flex items-center gap-2">
              <Avatar size="sm">
                <Avatar.Image alt={name} src={image} />
                <Avatar.Fallback delayMs={600}>JD</Avatar.Fallback>
              </Avatar>

              <div className="flex flex-col gap-0">
                <p className="text-sm leading-5 font-medium">{name}</p>
                <p className="text-xs leading-none text-muted">{email}</p>
              </div>
            </div>
          </div>

          <Dropdown.Menu>
            <Dropdown.Item id="dashboard">
              <Label>Dashboard</Label>
            </Dropdown.Item>

            <Dropdown.Item id="profile">
              <Label>Profile</Label>
            </Dropdown.Item>

            <Dropdown.Item id="settings">
              <div className="flex w-full items-center justify-between gap-2">
                <Label>Settings</Label>
                <Gear className="size-3.5 text-muted" />
              </div>
            </Dropdown.Item>

            <Dropdown.Item id="new-project">
              <div className="flex w-full items-center justify-between gap-2">
                <Label>Create Team</Label>
                <Persons className="size-3.5 text-muted" />
              </div>
            </Dropdown.Item>

            <Dropdown.Item
              id="logout"
              textValue="Logout"
              variant="danger"
              onAction={() => setIsModalOpen(true)}
            >
              <div className="flex w-full items-center justify-between">
                <Label>Log Out</Label>
                <ArrowRightFromSquare className="size-3.5 text-danger" />
              </div>
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>

      {/* Keep Modal outside Dropdown */}
      <Modal isOpen={isModalOpen} onOpenChange={setIsModalOpen}>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog className="sm:max-w-90">
              <Modal.CloseTrigger />

              <Modal.Header>
                <Modal.Icon className="bg-default text-foreground">
                  <ArrowRightFromSquare />
                </Modal.Icon>

                <Modal.Heading>Confirm Logout</Modal.Heading>
              </Modal.Header>

              <Modal.Body>
                <p>
                  Are you sure you want to log out of your account?
                </p>
              </Modal.Body>

              <Modal.Footer>
                <Button
                    variant="outline"
                  className="w-full"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isLoading}
                >
                  Cancel
                </Button>

                <Button variant="danger"
                  className="w-full"
                  onClick={handleSignOut}
                  disabled={isLoading}
                >
                  {isLoading ? "Logging out..." : "Log Out"}
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
}