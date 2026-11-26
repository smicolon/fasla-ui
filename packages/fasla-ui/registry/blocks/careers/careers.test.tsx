import { describe, it, expect, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { CareersRoleAction, Figures, arabicCount, distinctValues, filterRoles, type CareersRole } from "./careers"
import { CareersOpenRolesHairlineList, careersOpenRolesHairlineListCopy } from "../careers-open-roles-hairline-list/CareersOpenRolesHairlineList"
import { CareersFeaturedRoleSpotlight, careersFeaturedRoleSpotlightCopy } from "../careers-featured-role-spotlight/CareersFeaturedRoleSpotlight"
import { CareersPerksBenefits, careersPerksBenefitsCopy } from "../careers-perks-benefits/CareersPerksBenefits"

const ROLES: CareersRole[] = [
  { id: "a", title: "Senior Product Designer", department: "Design", summary: "Own the system", location: "Remote", commitment: "Full-time" },
  { id: "b", title: "Motion Designer", department: "Design", summary: "Define how it moves", location: "Dubai", commitment: "Contract" },
  { id: "c", title: "Platform Engineer", department: "Engineering", summary: "Run the pipeline", location: "Remote", commitment: "Full-time" },
]

describe("filterRoles", () => {
  it("narrows by team, place and type, and treats an empty or `all` value as no filter", () => {
    expect(filterRoles(ROLES).map((role) => role.id)).toEqual(["a", "b", "c"])
    expect(filterRoles(ROLES, { department: "all" }).map((role) => role.id)).toEqual(["a", "b", "c"])
    expect(filterRoles(ROLES, { department: "Design" }).map((role) => role.id)).toEqual(["a", "b"])
    expect(filterRoles(ROLES, { department: "Design", commitment: "Contract" }).map((role) => role.id)).toEqual(["b"])
    expect(filterRoles(ROLES, { location: "Remote" }).map((role) => role.id)).toEqual(["a", "c"])
  })

  it("searches the title, the summary and the team without regard to case", () => {
    expect(filterRoles(ROLES, { query: "PIPELINE" }).map((role) => role.id)).toEqual(["c"])
    expect(filterRoles(ROLES, { query: "  motion " }).map((role) => role.id)).toEqual(["b"])
    expect(filterRoles(ROLES, { query: "engineering" }).map((role) => role.id)).toEqual(["c"])
    expect(filterRoles(ROLES, { query: "nothing here" })).toEqual([])
  })
})

describe("distinctValues", () => {
  it("lists each value once, in order of first appearance, and skips roles without one", () => {
    expect(distinctValues(ROLES, "department")).toEqual(["Design", "Engineering"])
    expect(distinctValues([...ROLES, { id: "d", title: "No team" }], "department")).toEqual(["Design", "Engineering"])
  })
})

describe("arabicCount", () => {
  const forms = { zero: "لا وظائف", one: "وظيفة", two: "وظيفتان", few: "{n} وظائف", many: "{n} وظيفة" }
  it("picks the form that agrees with the number and writes it in Western digits", () => {
    expect([0, 1, 2, 3, 10, 11, 25].map((n) => arabicCount(n, forms))).toEqual(["لا وظائف", "وظيفة", "وظيفتان", "3 وظائف", "10 وظائف", "11 وظيفة", "25 وظيفة"])
  })
})

describe("Figures", () => {
  it("keeps a pay range in one left-to-right run and each figure in an Arabic sentence in its own", () => {
    const range = render(<Figures>{"$95K–$120K"}</Figures>)
    expect([...range.container.querySelectorAll("bdi")].map((bdi) => bdi.textContent)).toEqual(["$95K–$120K"])
    const sentence = render(<Figures>{"من 95 إلى 120 ألف دولار"}</Figures>)
    expect([...sentence.container.querySelectorAll("bdi")].map((bdi) => bdi.textContent)).toEqual(["95", "120"])
  })
})

describe("CareersRoleAction", () => {
  const first = ROLES[0] as CareersRole
  it("is a link when the role has an href, and a button that calls onSelect when it has none", () => {
    const onSelect = vi.fn()
    const { rerender } = render(<CareersRoleAction role={{ ...first, href: "/careers/a" }} label="View role" onSelect={onSelect} />)
    expect(screen.getByRole("link", { name: "View role: Senior Product Designer" }).getAttribute("href")).toBe("/careers/a")
    rerender(<CareersRoleAction role={first} label="View role" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "View role: Senior Product Designer" }))
    expect(onSelect).toHaveBeenCalledWith(first)
  })
})

describe("Open Roles — Hairline List", () => {
  it("filters the list with the team chips, and the count follows", () => {
    render(<CareersOpenRolesHairlineList />)
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6)
    expect(screen.getByText("6 open roles")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Design" }))
    expect(screen.getByRole("button", { name: "Design" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2)
    expect(screen.getByText("2 open roles")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "All roles" }))
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6)
  })

  it("shows the total it is given while no chip is pressed, and says so when a chip leaves nothing", () => {
    const { rerender } = render(<CareersOpenRolesHairlineList total={24} />)
    expect(screen.getByText("24 open roles")).toBeTruthy()
    rerender(<CareersOpenRolesHairlineList roles={[]} />)
    expect(screen.getByText("No open roles match this team.")).toBeTruthy()
  })

  it("writes the Arabic count in the form that agrees with it", () => {
    render(<CareersOpenRolesHairlineList locale="ar" />)
    expect(screen.getByText("6 وظائف متاحة")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "التصميم" }))
    expect(screen.getByText("وظيفتان متاحتان")).toBeTruthy()
  })
})

describe("Featured Role Spotlight", () => {
  it("lists the role's four facts and the team's other roles", () => {
    render(<CareersFeaturedRoleSpotlight />)
    expect(screen.getByRole("heading", { level: 2 }).textContent).toContain("Senior Product Designer")
    expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual(["Salary", "Location", "Commitment", "Team"])
    expect(screen.getByRole("button", { name: /Motion Designer/ })).toBeTruthy()
  })

  it("copies the link where there is no share sheet, says so, and reports the press", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    const onShare = vi.fn()
    render(<CareersFeaturedRoleSpotlight shareUrl="https://example.com/roles/1" onShare={onShare} />)
    fireEvent.click(screen.getByRole("button", { name: "Share role" }))
    expect(await screen.findByText("Link copied")).toBeTruthy()
    expect(writeText).toHaveBeenCalledWith("https://example.com/roles/1")
    expect(onShare).toHaveBeenCalledTimes(1)
  })

  it("sends a card without an href to onRoleSelect", () => {
    const onRoleSelect = vi.fn()
    render(<CareersFeaturedRoleSpotlight onRoleSelect={onRoleSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Design Ops Lead/ }))
    expect(onRoleSelect.mock.calls[0]?.[0].id).toBe("design-ops-lead")
  })
})

describe("Perks & Benefits", () => {
  it("lists the six perks, and the footer button is a link only when it has somewhere to go", () => {
    const onSeeRoles = vi.fn()
    const { rerender } = render(<CareersPerksBenefits onSeeRoles={onSeeRoles} />)
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6)
    fireEvent.click(screen.getByRole("button", { name: "See open roles" }))
    expect(onSeeRoles).toHaveBeenCalledTimes(1)
    rerender(<CareersPerksBenefits seeRolesHref="/careers" />)
    expect(screen.getByRole("link", { name: "See open roles" }).getAttribute("href")).toBe("/careers")
  })
})

describe("Featured Role Spotlight pay tile", () => {
  it("keeps the default pay on one line: 14 characters in English, 19 in Arabic", () => {
    expect(String(careersFeaturedRoleSpotlightCopy.en.featured.pay).length).toBeLessThanOrEqual(14)
    expect(String(careersFeaturedRoleSpotlightCopy.ar.featured.pay).length).toBeLessThanOrEqual(19)
  })
})

describe("default copy stays inside the documented limits", () => {
  const titleLimit = 27
  const lists: [string, CareersRole[]][] = [
    ["en hairline", careersOpenRolesHairlineListCopy.en.roles],
    ["ar hairline", careersOpenRolesHairlineListCopy.ar.roles],
    ["en spotlight", [careersFeaturedRoleSpotlightCopy.en.featured, ...careersFeaturedRoleSpotlightCopy.en.others]],
    ["ar spotlight", [careersFeaturedRoleSpotlightCopy.ar.featured, ...careersFeaturedRoleSpotlightCopy.ar.others]],
  ]

  it.each(lists)("%s: a role's title is %i characters or fewer", (_name, roles) => {
    for (const role of roles) expect(String(role.title).length).toBeLessThanOrEqual(titleLimit)
  })

  it("writes Arabic without a Latin letter, a middle dot or a dash", () => {
    // Ids are keys, not copy; every other string is read by a person.
    const strings = (value: unknown, key = ""): string[] =>
      typeof value === "string"
        ? key === "id" || key === "contactEmail"
          ? []
          : [value]
        : Array.isArray(value)
          ? value.flatMap((item) => strings(item))
          : value && typeof value === "object"
            ? Object.entries(value).flatMap(([name, item]) => strings(item, name))
            : []
    const arabic = strings([
      careersOpenRolesHairlineListCopy.ar,
      careersFeaturedRoleSpotlightCopy.ar,
      careersPerksBenefitsCopy.ar,
    ]).join("\n")
    expect(arabic).not.toMatch(/[A-Za-z]/)
    // An en dash is allowed only inside a number range, as Figma writes the Spotlight tile's pay.
    expect(arabic).not.toMatch(/[·—]|(?<!\d)–|–(?!\d)/)
  })
})
