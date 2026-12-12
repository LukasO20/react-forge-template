/*
Vitest component can be created if component contains multiple child components, 
which is necessary test interface results according user interaction.
*/
import { it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

it("should click the catalog exploration link", async () => {
    //Here might be <ProfileCard /> component rendering and using own logic to show something
    
    //Good test here, because the real reason is test user interaction with the component, not the component itself.
    const user = userEvent.setup();
    await user.click(screen.getByRole("link", { name: "Catalog exploration" }));
});