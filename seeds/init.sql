IF DB_ID('Hotel-Management') IS NULL
    CREATE DATABASE [Hotel-Management];


USE [Hotel-Management];


-- Create Users table if not exists
IF OBJECT_ID('dbo.Users', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Users (
        id INT IDENTITY(1,1) PRIMARY KEY,
        username NVARCHAR(100) NOT NULL UNIQUE,
        passwordHash NVARCHAR(255) NOT NULL,
        role NVARCHAR(50) NOT NULL DEFAULT 'user',
        createdAt DATETIME2 DEFAULT SYSDATETIME()
    );
END


-- Create Rooms table if not exists
IF OBJECT_ID('dbo.Rooms', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Rooms (
        id INT IDENTITY(1,1) PRIMARY KEY,
        roomName NVARCHAR(100) NOT NULL,
        capacity INT NOT NULL,
        createdBy INT NOT NULL,
        createdAt DATETIME2 DEFAULT SYSDATETIME(),
        GuestId INT NULL,
        FOREIGN KEY (createdBy) REFERENCES dbo.Users(id),
        FOREIGN KEY (GuestId) REFERENCES dbo.Users(id)
    );
END


-- Insert Users if not exists
IF NOT EXISTS (SELECT 1 FROM dbo.Users WHERE username = 'admin')
    INSERT INTO dbo.Users (username, passwordHash, role)
    VALUES ('admin', '$2b$10$72aDaV23EwqYmsFo3Bae/KgJW96xf6szgVrDlWMG44R1LJgYyE9mC', 'admin');

IF NOT EXISTS (SELECT 1 FROM dbo.Users WHERE username = 'user11')
    INSERT INTO dbo.Users (username, passwordHash, role)
    VALUES ('user11', '$2b$10$GBcJubZVPmo9aHSec83uuuwf9KDk.2k.eykfj6Pcz.9XfAvqonpmu', 'user');

IF NOT EXISTS (SELECT 1 FROM dbo.Users WHERE username = 'user12')
    INSERT INTO dbo.Users (username, passwordHash, role)
    VALUES ('user12', '$2b$10$m3HykAD0.j3HZ0k6cMauelVlt0TIMHmjXDLMvWQ0E6wvIZN5ZPssy', 'user');


-- Insert Rooms if not exists
IF NOT EXISTS (SELECT 1 FROM dbo.Rooms WHERE roomName = 'Conference Room')
    INSERT INTO dbo.Rooms (roomName, capacity, createdBy)
    VALUES ('Conference Room', 10, 1);

IF NOT EXISTS (SELECT 1 FROM dbo.Rooms WHERE roomName = 'Meeting Room A')
    INSERT INTO dbo.Rooms (roomName, capacity, createdBy)
    VALUES ('Meeting Room A', 5, 2);

IF NOT EXISTS (SELECT 1 FROM dbo.Rooms WHERE roomName = 'Training Room')
    INSERT INTO dbo.Rooms (roomName, capacity, createdBy)
    VALUES ('Training Room', 20, 1);

