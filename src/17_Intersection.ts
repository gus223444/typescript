type Person = { name: string }
type Emplloyee = { employeeId: number }

type Staff = Person & Emplloyee

const worker: Staff = {
    name: 'Alice',
    employeeId: 1
}
interface Car {
    brand: string
}
interface Electric {
    battery: number
}
type ElectricCar = Car & Electric

const mayCar: ElectricCar = {
    brand: 'Hyundai',
    battery: 85
}

type Logger = {
    log:()=>void
}
type Timestamp = {
    time: Date
}
const printLog = (item: Logger & Timestamp) => {
    item.log()
    console.log(item.time.toLocaleDateString());
}
printLog({
    log: () => console.log('Logging..'),
    time: new Date()

})
