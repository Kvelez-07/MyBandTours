-- User Roles
CREATE TABLE Roles (
    Id INT NOT NULL IDENTITY(1,1),
    Role NVARCHAR(50) NOT NULL,
    CONSTRAINT PK_Roles_Id PRIMARY KEY (Id)
);
GO

-- Role Insertions
INSERT INTO Roles (Role)
VALUES 
    ('Admin'),
    ('Customer');
GO

-- App Users
CREATE TABLE Users (
    Id INT NOT NULL IDENTITY(1,1),
    Username NVARCHAR(50) NOT NULL,
    Password NVARCHAR(255) NOT NULL,
    RolesId INT NOT NULL, -- FK to Roles
    CONSTRAINT PK_Users_Id PRIMARY KEY (Id),
    CONSTRAINT FK_Roles_Id FOREIGN KEY (RolesId) REFERENCES Roles (Id)
);
GO

-- User Insertions
INSERT INTO Users (Username, Password, RolesId)
VALUES 
    ('Admin', 'AdminPassword123', 1),  -- Admin
    ('Customer', 'CustomerPassword123', 2);  -- Customer
GO

-- Concerts Table
CREATE TABLE Concerts (
    Id INT NOT NULL IDENTITY(1,1),
    Code NVARCHAR(50) NOT NULL, -- Concert Code
    Band NVARCHAR(50) NOT NULL,
    Genre NVARCHAR(50) NOT NULL,
    ConcertDate DATE NOT NULL,
    ConcertTime TIME NOT NULL,
    Country NVARCHAR(50) NOT NULL,
    Location NVARCHAR(50) NOT NULL,
    CONSTRAINT PK_Concerts_Id PRIMARY KEY (Id)
);
GO

-- Concert Insertions
INSERT INTO Concerts (Code, Band, Genre, ConcertDate, ConcertTime, Country, Location)
VALUES 
    ('RS2024', 'The Rolling Stones', 'Rock', '2024-11-15', '19:30', 'USA', 'Madison Square Garden'),
    ('CP2024', 'Coldplay', 'Alternative Rock', '2024-12-01', '20:00', 'UK', 'Wembley Stadium'),
    ('GN2025', 'Guns N Roses', 'Hard Rock', '2025-01-10', '21:00', 'Costa Rica', 'Parque Viva'),
    ('BE2025', 'Billie Eilish', 'Pop', '2025-02-20', '18:30', 'UK', 'O2 Arena'),
    ('MT2025', 'Metallica', 'Heavy Metal', '2025-03-05', '22:00', 'USA', 'Allegiant Stadium'),
    ('PO2025', 'Poison', 'Glam Rock', '2025-04-15', '20:30', 'USA', 'MetLife Stadium'),
    ('AM2025', 'Arctic Monkeys', 'Indie Rock', '2025-05-20', '19:00', 'Ireland', 'Croke Park');
GO

-- STORED PROCEDURES

-- 1. Add Concert
CREATE OR ALTER PROCEDURE AddConcert
    @Code NVARCHAR(50),
    @Band NVARCHAR(50),
    @Genre NVARCHAR(50),
    @ConcertDate DATE,
    @ConcertTime TIME,
    @Country NVARCHAR(50),
    @Location NVARCHAR(50)
AS
BEGIN
    INSERT INTO Concerts (Code, Band, Genre, ConcertDate, ConcertTime, Country, Location)
    VALUES (@Code, @Band, @Genre, @ConcertDate, @ConcertTime, @Country, @Location);
END;
GO

-- 2. Update Concert Data
CREATE OR ALTER PROCEDURE UpdateConcert
    @Code NVARCHAR(50),
    @Band NVARCHAR(50),
    @Genre NVARCHAR(50),
    @ConcertDate DATE,
    @ConcertTime TIME,
    @Country NVARCHAR(50),
    @Location NVARCHAR(50)
AS
BEGIN
    UPDATE Concerts
    SET Band = @Band,
        Genre = @Genre,
        ConcertDate = @ConcertDate,
        ConcertTime = @ConcertTime,
        Country = @Country,
        Location = @Location
    WHERE Code = @Code;
END;
GO

-- 3. Get All Concerts
CREATE OR ALTER PROCEDURE GetConcerts
AS
BEGIN
    SELECT * FROM Concerts;
END;
GO

-- 4. Delete Concert by Code
CREATE OR ALTER PROCEDURE DeleteConcert
    @Code NVARCHAR(50)
AS
BEGIN
    DELETE FROM Concerts
    WHERE Code = @Code;
END;
GO

-- 5. Get Concert by Band
CREATE OR ALTER PROCEDURE GetConcertByBand
    @Band NVARCHAR(50)
AS
BEGIN
    SELECT * FROM Concerts
    WHERE Band = @Band;
END;
GO

-- 6. Get Concert by Location
CREATE OR ALTER PROCEDURE GetConcertByLocation
    @Location NVARCHAR(50)
AS
BEGIN
    SELECT * FROM Concerts
    WHERE Location = @Location;
END;
GO

-- 7. User Login
CREATE OR ALTER PROCEDURE UserLogin
    @Username NVARCHAR(50),
    @Password NVARCHAR(255)
AS
BEGIN
    DECLARE @RoleId INT, @Role NVARCHAR(50), @UserId INT;
    
    SELECT @UserId = Id, @RoleId = RolesId
    FROM Users
    WHERE Username = @Username AND Password = @Password;
    
    IF (@UserId IS NOT NULL)
    BEGIN
        SELECT @Role = Role FROM Roles WHERE Id = @RoleId;
        
        SELECT @UserId AS UserId, @Username AS Username, @Role AS UserRole;
    END
    ELSE
    BEGIN
        SELECT 'Invalid username or password' AS ErrorMessage;
    END
END;
GO
