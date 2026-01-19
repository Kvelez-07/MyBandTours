function GetConcerts() {
    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/BandTours/GetConcerts/',
        data: {}, // No JSON values
        success: function (response) {
            if (response.Code === 1) { // JSON value from Controller return
                console.log('Server Response:', response);

                // Clear the table body
                document.getElementById('tour-table-body').innerHTML = '';
                response.JsonResponseConcerts.forEach(concert => {
                    let concertDate = new Date(parseInt(concert.ConcertDate.substr(6)));
                    let formattedDate = concertDate.toLocaleDateString('en-US');

                    // Format the time properly
                    let timeStr = concert.ConcertTime.Hours.toString().padStart(2, '0') + ':' +
                        concert.ConcertTime.Minutes.toString().padStart(2, '0');

                    document.getElementById('tour-table-body').innerHTML += `
                        <tr>
                            <td>${concert.Code}</td>
                            <td>${concert.Band}</td>
                            <td>${concert.Genre}</td>
                            <td>${formattedDate}</td>
                            <td>${timeStr}</td>
                            <td>${concert.Country}</td>
                            <td>${concert.Location}</td>
                        </tr>`;
                });
            } else {
                console.log('Connection Failed');
            }
        },
        error: function (error) {
            console.error('Error:', error);
        }
    });
}

//document.addEventListener('DOMContentLoaded', function () {
//    GetConcerts();
//});

$(document).ready(function () {
    GetConcerts();
});

function ClearTable() {
    document.getElementById('tour-table-body').innerHTML = '';
}

function GetConcertByBand() {
    let bandName = document.getElementById('bandName').value;

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/BandTours/GetConcertByBand/', // The controller action to call
        data: { 'bandName': bandName }, // Pass the band name as a parameter
        success: function (response) {
            if (response.Code === 1) { // JSON value from Controller return
                console.log('Server Response:', response);
                // Clear the table body
                document.getElementById('tour-table-body').innerHTML = '';
                response.JsonResponseConcerts.forEach(concert => {
                    let concertDate = new Date(parseInt(concert.ConcertDate.substr(6)));
                    let formattedDate = concertDate.toLocaleDateString('en-US');

                    // Format the time properly
                    let timeStr = concert.ConcertTime.Hours.toString().padStart(2, '0') + ':' +
                        concert.ConcertTime.Minutes.toString().padStart(2, '0');

                    document.getElementById('tour-table-body').innerHTML += `
                        <tr>
                            <td>${concert.Code}</td>
                            <td>${concert.Band}</td>
                            <td>${concert.Genre}</td>
                            <td>${formattedDate}</td>
                            <td>${timeStr}</td>
                            <td>${concert.Country}</td>
                            <td>${concert.Location}</td>
                        </tr>`;
                });

            } else {
                console.log('Connection Failed');
            }
        },
        error: function (error) {
            console.error('Error:', error);
        }
    });
}

function GetConcertByLocation() {
    let location = document.getElementById('location').value;

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/BandTours/GetConcertByLocation/', // The controller action to call
        data: { 'location': location }, // Pass the location as a parameter
        success: function (response) {
            if (response.Code === 1) { // JSON value from Controller return
                console.log('Server Response:', response);
                // Clear the table body
                document.getElementById('tour-table-body').innerHTML = '';
                response.JsonResponseConcerts.forEach(concert => {
                    let concertDate = new Date(parseInt(concert.ConcertDate.substr(6)));
                    let formattedDate = concertDate.toLocaleDateString('en-US');

                    // Format the time properly
                    let timeStr = concert.ConcertTime.Hours.toString().padStart(2, '0') + ':' +
                        concert.ConcertTime.Minutes.toString().padStart(2, '0');

                    document.getElementById('tour-table-body').innerHTML += `
                        <tr>
                            <td>${concert.Code}</td>
                            <td>${concert.Band}</td>
                            <td>${concert.Genre}</td>
                            <td>${formattedDate}</td>
                            <td>${timeStr}</td>
                            <td>${concert.Country}</td>
                            <td>${concert.Location}</td>
                        </tr>`;
                });

            } else {
                console.log('Connection Failed');
            }
        },
        error: function (error) {
            console.error('Error:', error);
        }
    });
}

function AddConcert() {
    // Get values from form
    let code = document.getElementById('concertCode').value;
    let band = document.getElementById('bandName').value;
    let genre = document.getElementById('genre').value;
    let date = document.getElementById('date').value;
    let time = document.getElementById('time').value;
    let country = document.getElementById('country').value;
    let location = document.getElementById('location').value;

    // Basic validation
    if (!code || !band || !genre || !date || !time || !country || !location) {
        alert('Please fill in all fields');
        return;
    }

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/BandTours/AddConcert/',
        data: {
            'code': code,
            'band': band,
            'genre': genre,
            'concertDate': date,
            'concertTime': time,
            'country': country,
            'location': location
        },
        success: function (response) {
            if (response.Code === 1) {
                alert('Concert added successfully');
                // Clear the form
                document.getElementById('concertCode').value = '';
                document.getElementById('bandName').value = '';
                document.getElementById('genre').value = '';
                document.getElementById('date').value = '';
                document.getElementById('time').value = '';
                document.getElementById('country').value = '';
                document.getElementById('location').value = '';
                // Refresh the concert list if you're showing it
                GetConcerts();
            } else {
                alert('Failed to add concert: ' + response.Message);
            }
        },
        error: function (error) {
            console.error('Error:', error);
            alert('Error occurred while adding the concert');
        }
    });
}

function UpdateConcert() {
    // Get values from form
    let code = document.getElementById('concertCode').value;
    let band = document.getElementById('bandName').value;
    let genre = document.getElementById('genre').value;
    let date = document.getElementById('date').value;
    let time = document.getElementById('time').value;
    let country = document.getElementById('country').value;
    let location = document.getElementById('location').value;

    // Basic validation
    if (!code || !band || !genre || !date || !time || !country || !location) {
        alert('Please fill in all fields');
        return;
    }

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/BandTours/UpdateConcert/',
        data: {
            'code': code,
            'band': band,
            'genre': genre,
            'concertDate': date,
            'concertTime': time,
            'country': country,
            'location': location
        },
        success: function (response) {
            if (response.Code === 1) {
                alert('Concert updated successfully');
                // Clear the form
                document.getElementById('concertCode').value = '';
                document.getElementById('bandName').value = '';
                document.getElementById('genre').value = '';
                document.getElementById('date').value = '';
                document.getElementById('time').value = '';
                document.getElementById('country').value = '';
                document.getElementById('location').value = '';
                // Refresh the concert list if you're showing it
                GetConcerts();
            } else {
                alert('Failed to update concert: ' + response.Message);
            }
        },
        error: function (error) {
            console.error('Error:', error);
            alert('Error occurred while updating the concert');
        }
    });
}

function DeleteConcert() {
    let concertCode = document.getElementById('concertCode').value;

    if (!concertCode) {
        alert('Please enter a concert code');
        return;
    }

    if (confirm('Are you sure you want to delete this concert?')) {
        $.ajax({
            type: 'POST',
            dataType: 'json',
            url: '/BandTours/DeleteConcert/',
            data: { 'code': concertCode },
            success: function (response) {
                if (response.Code === 1) {
                    alert('Concert deleted successfully');
                    // Clear the input field
                    document.getElementById('concertCode').value = '';
                    // Optionally refresh the concert list if you're showing it
                    GetConcerts();
                } else {
                    alert('Failed to delete concert: ' + response.Message);
                }
            },
            error: function (error) {
                console.error('Error:', error);
                alert('Error occurred while deleting the concert');
            }
        });
    }
}

function UserLogin() {
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;

    if (!username || !password) {
        alert('Please enter a username and password');
        return;
    }

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/Users/UserLogin/',
        data: { 'Username': username, 'Password': password },
        success: function (response) {
            if (response.Code === 1) {
                alert('Login successful');
                // Clear the input fields
                document.getElementById('username').value = '';
                document.getElementById('password').value = '';
                // Optionally redirect to another page
                window.location.href = '/BandTours/AdminDashboard';
            } else {
                alert('Login failed: ' + response.Message);
            }
        },
        error: function (error) {
            console.error('Error:', error);
            alert('Error occurred while logging in');
        }
    });
}
