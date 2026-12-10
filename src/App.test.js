import { render, screen } from "@testing-library/react";
import App from "./App";

test("zeigt die drei echten Produkte und ihre Kauf-Links", () => {
  render(<App />);

  const expected = [
    ["Grundlage kaufen", "https://volkster45.gumroad.com/l/jrwsew", "29 Euro"],
    ["WordCaps 2 kaufen", "https://volkster45.gumroad.com/l/ofhrrc", "16,49 US-Dollar"],
    ["Coach Kit kaufen", "https://volkster45.gumroad.com/l/daqeao", "14,99 Euro"],
  ];

  expected.forEach(([label, url, price]) => {
    expect(screen.getByRole("link", { name: label })).toHaveAttribute("href", url);
    expect(screen.getByText(price)).toBeInTheDocument();
  });

  expect(screen.queryByText(/learn react/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/John Doe|Jane Smith|Alex Johnson/)).not.toBeInTheDocument();
  expect(document.querySelector(".fa-star, .fa-star-half-alt")).not.toBeInTheDocument();
});
