const username: string = 'Hanh'
const age: number = 18
const isActive: boolean = true
const roles: string[] = ['admin', 'user']
type User = {
  name: string
  email: string
  isAdmin: boolean
}

const user: User = {
  name: "Hanh",
  email: "hanh@example.com",
  isAdmin: true
}

console.log(`Hello ${username}`)
console.log(
  `User: ${user.name} (email: ${user.email}), Roles: ${roles.join(", ")}, Active: ${isActive}`
)

function checkAge(age: number): string {
  if (age >= 18) {
    return "Adult"
  } else {
    return "Under 18"
  }
}

function checkAdmin (username: string, isAdmin: boolean): string{
  return isAdmin 
    ? `${username} is an admin`
    : `${username} is not an admin`
}
console.log(checkAdmin(user.name, user.isAdmin))

// Test
console.log(checkAge(age))