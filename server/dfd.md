```mermaid
graph TD
    %% External Entities
    Customer((Customer))
    Admin((Admin))

    %% Main Processes
    Auth[1.0<br/>User Authentication]
    Products[2.0<br/>Product Management]
    Cart[3.0<br/>Shopping Cart]
    Order[4.0<br/>Order Processing]
    AdminDash[5.0<br/>Admin Dashboard]

    %% Data Stores
    UserDB[(D1<br/>User Database)]
    ProductDB[(D2<br/>Product Database)]
    OrderDB[(D3<br/>Order Database)]
    CartSession[(D4<br/>Cart Session)]

    %% Sub-Processes
    Login[1.1<br/>Login]
    Register[1.2<br/>Register]
    Validate[1.3<br/>Validate]

    ViewProducts[2.1<br/>View Products]
    FilterProducts[2.2<br/>Filter Products]
    UpdateInventory[2.3<br/>Update Inventory]

    AddCart[3.1<br/>Add to Cart]
    UpdateCart[3.2<br/>Update Quantity]
    RemoveCart[3.3<br/>Remove Item]
    CalcTotal[3.4<br/>Calculate Total]

    DeliveryInfo[4.1<br/>Delivery Info]
    Payment[4.2<br/>Process Payment]
    Invoice[4.3<br/>Generate Invoice]
    Confirm[4.4<br/>Order Confirmation]

    ViewOrders[5.1<br/>View Orders]
    ManageProducts[5.2<br/>Manage Products]
    TrackDelivery[5.3<br/>Track Deliveries]

    %% Connections
    Customer --> Auth
    Customer --> Products
    Customer --> Cart
    
    Auth --> UserDB
    Auth --> Login & Register --> Validate
    Validate --> UserDB

    Products --> ProductDB
    Products --> ViewProducts --> FilterProducts
    FilterProducts --> ProductDB
    UpdateInventory --> ProductDB

    Cart --> CartSession
    Cart --> AddCart & UpdateCart & RemoveCart --> CartSession
    CalcTotal --> CartSession

    Cart --> Order
    Order --> DeliveryInfo --> Payment
    Payment --> Invoice --> Confirm
    Confirm --> OrderDB

    Admin --> AdminDash
    AdminDash --> ViewOrders & ManageProducts & TrackDelivery
    ViewOrders --> OrderDB
    ManageProducts --> ProductDB
    TrackDelivery --> OrderDB

    %% Styling
    classDef process fill:#87CEEB,stroke:#333,stroke-width:2px;
    classDef datastore fill:#98FB98,stroke:#333,stroke-width:2px;
    classDef external fill:#FFA07A,stroke:#333,stroke-width:2px;
    
    class Auth,Products,Cart,Order,AdminDash,Login,Register,Validate,ViewProducts,FilterProducts,UpdateInventory,AddCart,UpdateCart,RemoveCart,CalcTotal,DeliveryInfo,Payment,Invoice,Confirm,ViewOrders,ManageProducts,TrackDelivery process;
    class UserDB,ProductDB,OrderDB,CartSession datastore;
    class Customer,Admin external;
``` 