import { render, screen } from "@testing-library/react";
import App from "./App";

test("zeigt die zwei veröffentlichten Käufe und nicht Grundlage", () => {
  render(<App />);

  const expected = [
    ["WordCaps 2 kaufen", "https://volkster45.gumroad.com/l/ofhrrc", "16,49 US-Dollar"],
    ["Coach Kit kaufen", "https://volkster45.gumroad.com/l/daqeao", "14,99 Euro"],
  ];

  expected.forEach(([label, url, price]) => {
    expect(screen.getByRole("link", { name: label })).toHaveAttribute("href", url);
    expect(screen.getByText(price)).toBeInTheDocument();
  });

  expect(screen.queryByRole("link", { name: "Grundlage kaufen" })).not.toBeInTheDocument();
  expect(screen.queryByText(/drei Kauf/i)).not.toBeInTheDocument();
  expect(screen.getByText(/Die zwei Kauf-Links führen zu den bestehenden Gumroad-Seiten/)).toBeInTheDocument();
  expect(document.body.innerHTML).not.toContain("jrwsew");
  expect(screen.queryByText(/learn react/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/John Doe|Jane Smith|Alex Johnson/)).not.toBeInTheDocument();
  expect(document.querySelector(".fa-star, .fa-star-half-alt")).not.toBeInTheDocument();
});
