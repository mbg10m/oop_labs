## Step 1

```mermaid
classDiagram
    class Restaurant {
        -name: string
        -address: string
        +getName() string
    }
```

## Step 4

| Line | Will it be underlined in red? Which symbol in the diagrams of Steps 1 and 3 tells you?                                  | The error message                                                                                |
| ---- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| (a)  | Yes. `<<abstract>>` on `MenuItem` tells you it cannot be instantiated directly.                                         | Cannot create an instance of an abstract class.                                                  |
| (b)  | Yes. `#` before `category()` on `MenuItem` and `Dish` means `protected`, so external callers cannot invoke it directly. | Property 'category' is protected and only accessible within class 'MenuItem' and its subclasses. |
| (c)  | Yes. `-` before `name` on `Customer` means `private`, so it is only accessible inside `Customer`.                       | Property 'name' is private and only accessible within class 'Customer'.                          |

## Step 5

- (a) Yes. Multiplicity is `0..*`, at the `Order` end.
- (b) No. Multiplicity is `1`, at the `Customer` end.
- (c) Yes. Multiplicity is `0..*`, at the `OrderLine` end.
- (d) No. Multiplicity is `1`, at the `MenuItem` end.

## Step 6

If `Order` only kept a plain list of `MenuItem`s without `OrderLine`, ordering two Thieboudienne would require either duplicating `thieb` twice in the list (making quantity tracking and removal awkward) or losing per-line quantity/subtotal structure altogether.

## Step 7

Because an `OrderLine` is created inside `Order` and exists as part of that order's lines rather than existing independently, whereas a `MenuItem` (such as `thieb` or `bissap`) is an independent catalog item shared across many order lines and not owned by a single line.

## Step 8

- (a) No, the code is not wrong. In TypeScript/UML, an association from `Customer` (`1`) to `Order` (`0..*`) means a link exists conceptually or can be queried/passed via `new Order(customer)`, without requiring `Customer` to store an `orders` array field when `Order` holds `customer`.
- (b) Neither is strictly wrong—it reflects a lifecycle difference between an initial object (`new Order(awa)` before any line is added) and a completed/valid order with at least one line (`1..*`). A straightforward fix is to update the diagram multiplicity on the `OrderLine` end from `1..*` to `0..*` (or require at least one initial line in `Order`'s constructor to match `1..*`).

## Part B diagram

```mermaid
classDiagram
    direction TB
    class Trackable {
        <<interface>>
        +location() string
    }
    class Courier {
        -name: string
        -position: string
        +getName() string
        +moveTo(place: string) void
        +location() string
    }
    class DeliveryBike {
        -plate: string
        -gpsFix: string
        +location() string
    }
    class DeliveryZone {
        -name: string
        -couriers: Courier[]
        +getName() string
        +addCourier(courier: Courier) void
        +removeCourier(courier: Courier) boolean
        +firstAvailable() Courier
    }
    class Dispatcher {
        +assign(orderRef: string, zone: DeliveryZone) string
    }
    Trackable <|.. Courier
    Trackable <|.. DeliveryBike
    DeliveryZone "0..*" o-- "0..*" Courier
    Dispatcher ..> DeliveryZone
    Dispatcher ..> Courier
```

## Step 10

**Prediction 2:**

```text
Moussa
undefined Moussa Médina
```

**Question 5:**
Lines `plateau.removeCourier(moussa); medina.addCourier(moussa); moussa.moveTo("Médina");` and `console.log(plateau.firstAvailable()?.getName(), medina.firstAvailable()?.getName(), moussa.location());` show that composition is wrong because `moussa` is removed from `plateau`, added to `medina`, and continues to exist independently as a `Courier` (`moussa.location()` is `"Médina"`). A filled diamond would imply `DeliveryZone` exclusively owns `Courier`s and destroys them when removed or when the zone goes away.

## Step 11

**Question 6:**
`Dispatcher` would need a field/property (such as `private zone: DeliveryZone` or `private zones: DeliveryZone[]`) that stores/keeps a reference to `DeliveryZone` across calls rather than only receiving it as a method parameter in `assign()`.

## Step 12

| Relationship                           | Line number in `dispatch.ts` | That line of code                                                       |
| -------------------------------------- | ---------------------------- | ----------------------------------------------------------------------- |
| `Courier` realizes `Trackable`         | 5                            | `class Courier implements Trackable {`                                  |
| `DeliveryBike` realizes `Trackable`    | 29                           | `class DeliveryBike implements Trackable {`                             |
| `DeliveryZone` aggregates `Courier`    | 47                           | `  private couriers: Courier[] = [];`                                   |
| `Dispatcher` depends on `DeliveryZone` | 73                           | `  assign(orderRef: string, zone: DeliveryZone): string \| undefined {` |
| `Dispatcher` depends on `Courier`      | 74                           | `    const courier = zone.firstAvailable();`                            |

## Step 13

**Prediction 3:**

```text
6500 6500
6500 26500
```

**Checkpoint 13:**
Both `order` and `copy` held a reference to the exact same `OrderLine` object instance in memory, so calling `changeQuantity(10)` mutated that shared `OrderLine` and raised `copy.total()` as well.

## Step 14

Each order line belongs to at most one order (and is not shared across orders) is now false. `getLines()` handed the internal `OrderLine` reference out of `order`, and `addExistingLine()` took that same `OrderLine` reference into `copy` instead of creating a separate copy.

## Step 16

The **substitution** test fails first because a `Courier` is not a valid `Customer` wherever a `Customer` is expected (for example, placing an order as a customer or expecting customer order behavior), and `Customer` attributes/behaviors are not what makes someone a courier. Instead, model `Customer` and `Courier` as separate classes (or extract a shared interface/class like `Person` or `Contactable` if shared contact info is needed) and link `Courier` to `DeliveryZone` / `Dispatcher`.

## Step 17

```mermaid
classDiagram
    direction LR
    PromoCalculator ..> Order
    Menu "1" *-- "1..*" MenuSection
    MenuSection "0..*" o-- "0..*" MenuItem
    Restaurant "0..*" -- "0..*" Courier
```

| #   | Relationship        | Reason, in one sentence                                                                                                    |
| --- | ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | Dependency (`..>`)  | `PromoCalculator.apply()` only takes `Order` as a parameter to compute a discount and stores no reference to it.           |
| 2   | Composition (`*--`) | A `Menu` creates its `MenuSection`s and each section has no meaning outside that menu.                                     |
| 3   | Aggregation (`o--`) | A `MenuSection` groups `MenuItem`s, while the same `MenuItem` (like Bissap) can appear in multiple sections independently. |
| 4   | Association (`--`)  | `Restaurant` and `Courier` have a many-to-many working relationship without whole-part ownership.                          |

## Part E — working diagram

```mermaid
classDiagram
    direction TB
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
    }
    class Minibus {
        -fixedRoute: Route
    }
    class Taxi {
        -farePerKm: number
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +calculateFare(route: Route, stopsTravelled: number) number
    }
    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : records
    Trip "0..*" --> "1" Vehicle : records
    Trip "0..*" --> "1" Route : records
    Trip "1" *-- "0..*" Ticket : sells
    Route "0..*" o-- "1..*" Stop : ordered stops
    FareCalculator ..> Route
```

## Part E — first draft

```mermaid
classDiagram
    direction TB
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
    }
    class Minibus {
        -fixedRoute: Route
    }
    class Taxi {
        -farePerKm: number
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +calculateFare(route: Route, stopsTravelled: number) number
    }
    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : records
    Trip "0..*" --> "1" Vehicle : records
    Trip "0..*" --> "1" Route : records
    Trip "1" *-- "0..*" Ticket : sells
    Route "0..*" o-- "1..*" Stop : ordered stops
    FareCalculator ..> Route
```

## Part E — final

```mermaid
classDiagram
    direction TB
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
    }
    class Minibus {
    }
    class Taxi {
        -farePerKm: number
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +calculateFare(route: Route, stopsTravelled: number) number
    }
    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : records
    Trip "0..*" --> "1" Vehicle : records
    Trip "0..*" --> "1" Route : records
    Trip "1" *-- "0..*" Ticket : sells
    Route "0..*" o-- "1..*" Stop : ordered stops
    FareCalculator ..> Route
```

## Step 22

| Classes                   | Relationship   | Requirement sentence that justifies it                                                                             |
| ------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------ |
| `Vehicle`, `Minibus`      | Generalization | "Each vehicle is either a minibus (which serves one fixed route) or a taxi (which has a fare per kilometre)."      |
| `Vehicle`, `Taxi`         | Generalization | "Each vehicle is either a minibus (which serves one fixed route) or a taxi (which has a fare per kilometre)."      |
| `Insurable`, `Vehicle`    | Realization    | "Vehicles and drivers must both be able to report `insuranceExpiry(): Date`."                                      |
| `Insurable`, `Driver`     | Realization    | "Vehicles and drivers must both be able to report `insuranceExpiry(): Date`."                                      |
| `Minibus`, `Route`        | Association    | "Each vehicle is either a minibus (which serves one fixed route)..."                                               |
| `Trip`, `Driver`          | Association    | "A trip records a date, the driver, the vehicle and the route. A driver makes many trips..."                       |
| `Trip`, `Vehicle`         | Association    | "...and so does a vehicle."                                                                                        |
| `Trip`, `Route`           | Association    | "A trip records a date, the driver, the vehicle and the route."                                                    |
| `Trip`, `Ticket`          | Composition    | "A ticket has a number and a price, belongs to exactly one trip, and means nothing without it."                    |
| `Route`, `Stop`           | Aggregation    | "A route has a name and an ordered list of stops. The same stop, for example Colobane, is used by several routes." |
| `FareCalculator`, `Route` | Dependency     | "A fare calculator computes a ticket price from a route and a number of stops travelled. It keeps nothing."        |

- **(a)** Choosing between composition and aggregation for `Route` and `Stop` was hardest because a route has an ordered list of stops, yet the same stop can be shared across multiple routes; requiring no shared parts for composition made aggregation (`o--`) the clear choice.
- **(b)** I removed the redundant `-fixedRoute: Route` attribute from `Minibus` because the association line from `Minibus` to `Route` (`serves`) already represents that link in the class diagram, and I verified every requirement sentence against the remaining boxes, multiplicities, and arrows.

```[cite: 4]

```
