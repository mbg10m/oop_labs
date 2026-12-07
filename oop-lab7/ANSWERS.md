# Lab 7 — Answers, Predictions, and Diagrams

---

# Part A — From Diagram to Code

## Step 1

- **Question 1(a):** `User` is not an object in the program; it is an external **actor** (drawn as a stick figure) outside the system.
- **Question 1(b):** The return messages are **3**, **5**, and **8** (shown with dashed arrows `-->>`).
- **Question 1(c):** `Wallet` must have `withdraw(amount)` (message **2**) and `deposit(amount)` (message **4**).
- **Question 1(d):** The `transfer` box sits lower because the `Transfer` object does not exist at the start—it is created partway through the scenario at message **7** (`new Transfer(...)`).
- **Question 1(e):** Transferring money coordinates two separate wallets (`from` and `to`) and creates a `Transfer` record, so placing it in `TransferService` keeps `Wallet` simple and focused only on its own balance.

## Step 3

- **Prediction 1:**
  ```text
  Moussa → Awa: 50000 FCFA
  65000 8000
  ```
- **Question 2(a):** Awa's extra 50,000 FCFA was created out of thin air because `service.transfer` called `to.deposit(50000)` unconditionally without checking whether `from.withdraw(50000)` succeeded.
- **Question 2(b):** The **refused/insufficient funds** scenario is missing, and the return value of message **2** (`from.withdraw(5000)`) decides whether the transfer succeeds (`true`) or stops (`false`).

## Step 4

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: TransferService
    participant From as from: Wallet
    participant To as to: Wallet
    User->>S: transfer(from, to, 5000)
    S->>From: withdraw(5000)
    From-->>S: accepted?
    alt withdrawal accepted
        S->>To: deposit(5000)
        To-->>S: true
        create participant T as transfer: Transfer
        S->>T: new Transfer(from, to, 5000)
        S-->>User: transfer
    else withdrawal refused
        S-->>User: undefined
    end
```

- **Question 3:**
  - Error message: `'t1' is possibly 'undefined'. ts(18048)` (and `'t2' is possibly 'undefined'. ts(18048)`).
  - Why: Changing the return type of `transfer()` to `Transfer | undefined` means `t1` and `t2` can now be `undefined` when a withdrawal fails, so TypeScript stops you from calling `.describe()` without checking first (`?.`).

## Step 5

- **Prediction 2:**
  ```text
  Awa → Moussa: 5000 FCFA
  15000 8000
  undefined
  65000 8000
  ```
- **Question 4:**
  - Order of messages sent:
    1. `to.deposit(amount)`
    2. `from.withdraw(amount)`
    3. `new Transfer(from, to, amount)` (only if both succeeded)
  - Compared with the Step 4 diagram, `deposit(amount)` moved **before** `withdraw(amount)` (and outside the `alt` guard), which brings back the Step 3 bug: when Moussa lacks funds, Awa still receives 50,000 FCFA even though `transfer()` returns `undefined`.

---

# Part B — From Code to Diagram

## Step 6

- **Prediction 3:**
  ```text
  2 1000
  Water true
  Electricity false
  Internet true
  ```

```mermaid
sequenceDiagram
    actor User
    participant P as payer: BillPayer
    participant W as wallet: Wallet
    participant B as bill: Bill
    User->>P: payAll(fatou, bills)
    loop for each bill in bills
        P->>B: getAmount()
        B-->>P: amount
        P->>W: withdraw(amount)
        W-->>P: accepted?
        opt withdrawal accepted
            P->>B: markPaid()
        end
    end
    P-->>User: count
```

- **Question 5(a):** I used `opt` because the `if` has no `else` branch—when `withdraw` returns `false`, nothing happens in that turn of the loop.
- **Question 5(b):** No return arrow is drawn for `markPaid()` because its return type is `void` and `payAll` does not use any return value from it.

## Step 7

- **Question 6:**

| Diagram | Message                        | Receiver's class | Method in `transfer.ts`, with its return type           |
| ------- | ------------------------------ | ---------------- | ------------------------------------------------------- |
| Step 4  | `withdraw(5000)`               | `Wallet`         | `withdraw(amount: number): boolean`                     |
| Step 4  | `deposit(5000)`                | `Wallet`         | `deposit(amount: number): boolean`                      |
| Step 4  | `new Transfer(from, to, 5000)` | `Transfer`       | `constructor(from: Wallet, to: Wallet, amount: number)` |
| Step 6  | `getAmount()`                  | `Bill`           | `getAmount(): number`                                   |
| Step 6  | `withdraw(amount)`             | `Wallet`         | `withdraw(amount: number): boolean`                     |
| Step 6  | `markPaid()`                   | `Bill`           | `markPaid(): void`                                      |

```mermaid
classDiagram
    direction TB
    class Wallet {
        +withdraw(amount: number) boolean
        +deposit(amount: number) boolean
    }
    class Transfer {
    }
    class TransferService {
    }
    class Bill {
        +getAmount() number
        +markPaid() void
    }
    class BillPayer {
    }

    Transfer "0..*" --> "1" Wallet : from
    Transfer "0..*" --> "1" Wallet : to
    TransferService ..> Wallet : uses
    TransferService ..> Transfer : creates
    BillPayer ..> Wallet : uses
    BillPayer ..> Bill : uses
```

---

# Part C — Your Turn: Cash-Out at an Agent

## Part C — first draft

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent is closed
        S-->>User: undefined
    else agent is open
        S->>F: calculateFee(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: paid?
        alt wallet refuses payment
            S-->>User: undefined
        else wallet accepts payment
            S->>A: receiveCash(amount)
            opt amount >= 100000
                S-)N: sendSms(customer, amount)
            end
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            S-->>User: receipt
        end
    end
```

## Part C — final

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent is closed
        S-->>User: undefined
    else agent is open
        S->>F: calculateFee(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: paid?
        alt wallet refuses payment
            S-->>User: undefined
        else wallet accepts payment
            S->>A: receiveCash(amount)
            opt amount >= 100000
                S-)N: sendSms(customer, amount)
            end
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            S-->>User: receipt
        end
    end
```

## Step 10

- **Question 7(a):** Nothing needed to change between my first draft and final diagram because I verified every requirement path before coding: checking `agent.isOpen()` first, computing `fee` via `FeePolicy` only when the agent is open, checking `customer.withdraw(amount + fee)` before updating the agent's float (`receiveCash`), sending the async SMS alert (`-)`) only when `amount >= 100000`, and creating `Receipt` only at the end of the valid path.
- **Question 7(b):**

```mermaid
classDiagram
    direction TB
    class CashOutService {
        -fees: FeePolicy
        -notifier: Notifier
        +cashOut(customer: Wallet, agent: Agent, amount: number) Receipt | undefined
    }
    class FeePolicy {
        +calculateFee(amount: number) number
    }
    class Notifier {
        +sendSms(customer: Wallet, amount: number) void
    }
    class Agent {
        +isOpen() boolean
        +receiveCash(amount: number) void
    }
    class Wallet {
        +withdraw(amount: number) boolean
    }
    class Receipt {
    }

    CashOutService "0..*" --> "1" FeePolicy : fees
    CashOutService "0..*" --> "1" Notifier : notifier
    CashOutService ..> Agent : uses
    CashOutService ..> Wallet : uses
    CashOutService ..> Receipt : creates
```

- **Question 7(c):** On the fourth test line (`cashOut(awa, kiosk, 50000)`), Awa only has 28,300 FCFA left while the total needed is 50,500 FCFA, so the last message sent before the refusal is `withdraw(amount + fee)` (`withdraw(50500)`) to `customer: Wallet`, and its return value is `false`.

```[cite: 6]

```
