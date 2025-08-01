describe('Test API customer', () => {
    let token; 
    it('Login to get token', () => {
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/login',
            body: {
                username: 'jojoqa',
                password: 'P@ssw0rd'
            }
        }).then((response) => {
            expect(response.status).to.eq(307);
            expect(response.body).to.have.property('access_token');
            token = response.body.access_token;
        });
    });

//Get//
    it('Get customer list',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('data');
            response.body.data.forEach(customer => {
            expect(customer).to.have.property('id');})
        });
    })

    it('Get customer list with specified size', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers?size=2',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.body).to.have.property('data');
            response.body.data.forEach(customer => {
                expect(customer).to.have.property('id');
            });
            expect(response.body.data.length).to.equal(2);
        });
    });
    
    
    it('Get customer list page 2', () => {
        cy.wait(1000); 
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                page: 2 
            }
        }).then((response) => {
            expect(response.body).to.have.property('pagination');
            expect(response.body).to.have.property('data');
            expect(response.body.pagination.page).to.eq(2);
        });
    });
    
    it('Get customer by code', () => {
        cy.wait(1000); 
    
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                code: 'test10'
            }
        }).then((response) => {
            expect(response.body).to.have.property('data').that.is.an('array');
            const customerWithCode = response.body.data.find(customer => customer.code === 'test10');
            expect(customerWithCode).to.not.be.undefined;
            expect(customerWithCode.code).to.eq('test10');
        });
    });
    

    it('Get customer status = ACTIVE', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                active_status: 'ACTIVE'
            }
        }).then((response) => {
            expect(response.body).to.have.property('data');
            response.body.data.forEach(customer => {
                expect(customer.active_status).to.eq('ACTIVE');
            });
        });
    });

    it('Get customer status = INACTIVE', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                active_status: 'INACTIVE'
            }
        }).then((response) => {
            expect(response.body).to.have.property('data');
            response.body.data.forEach(customer => {
                expect(customer.active_status).to.eq('INACTIVE');
            });
        });
    });

    it('Get customer status = SUSPENDED & include_deleted = true', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                active_status: 'SUSPENDED',
                include_deleted: true
            }
        }).then((response) => {
            expect(response.body).to.have.property('data');
            response.body.data.forEach(customer => {
                expect(customer.active_status).to.eq('SUSPENDED');
            });
        });
    });

    it('Get customer with status SUSPENDED and include_deleted = false', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                active_status: 'SUSPENDED',
                include_deleted: false
            }
        }).then((response) => {
            expect(response.body).to.have.property('data');
            const suspendedCustomers = response.body.data.filter(customer => customer.active_status === 'SUSPENDED');
            expect(suspendedCustomers).to.have.length.greaterThan(0, 'Expected to find customers with status SUSPENDED');
        });
    });
    

    it('Get customer status and ensure no SUSPENDED status', () => {
        cy.wait(1000); 
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                include_deleted: false
            }
        }).then((response) => {
            expect(response.body).to.have.property('data');
            cy.log('Customer data:', JSON.stringify(response.body.data));
            const suspendedCustomers = response.body.data.filter(customer => customer.active_status === 'SUSPENDED');
            expect(suspendedCustomers).to.have.length(0, 'Expected no customers with status SUSPENDED');
        });
    });
    
    it('Get customerID',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c40baab173c6995a1c5c4284ca62',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.code).to.eq('test08');
        });
    })

    it('Get customerID delete',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4d4426b76feb3395a1aa43b09b6',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.active_status).to.eq('SUSPENDED');
        });
    })

    it('Get customer list not token',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(401);
        });
    }) 

//Post//
    it('Post a customer', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                code: `test${randomNumber}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('customer_id');
            expect(response.body).to.have.property('code');
        });
    });

    it('Post a customer not code', () => {
        cy.wait(1000)
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                code: ``
            }
        }).then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body.message).to.eq('code required');
        });
    });

    it('Post a customer duplicated', () => {
        cy.wait(1000)
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                code: 'test10'
            }
        }).then((response) => {
            expect(response.status).to.eq(500)
            expect(response.body.message).to.eq('ALREADY_EXISTS: duplicated key not allowed');
        })
    })

    it('Post a customer with a previously deleted code', () => {
        cy.wait(1000)
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                code: 'test11'
            }
        }).then((response) => {
            expect(response.status).to.eq(500)
            expect(response.body.message).to.eq('ALREADY_EXISTS: duplicated key not allowed');
        })
    })

    it('Post a customer not token', () => {
        cy.wait(1000)
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            failOnStatusCode: false,
            body:{
                code: 'test12'
            }
        }).then((response) => {
            expect(response.status).to.eq(401)
        })
    })

    it('Post a customer object', () => {
        cy.wait(1000)
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers',
            failOnStatusCode: false,
            body:{
                active_status: 'ACTIVE'
            }
        }).then((response) => {
            expect(response.status).to.eq(401)
        })
    })

//Patch//
    it('Patch a customer and verify code change',() =>{
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c5dc9ee6786e85f4218b7dc4c48f',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                code: 'abcd005'
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c5dc9ee6786e85f4218b7dc4c48f',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.code).to.eq('abcd005');
            });
        })
    })

    it('Patch a duplicated code', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4d450fe7aa69a37b1a7ceba59e5',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                code: 'test10'
            }
        }).then((response) => {
            expect(response.status).to.eq(500),
            expect(response.body.message).to.eq('ALREADY_EXISTS: duplicated key not allowed');
        })
    })

    it('Patch a not code', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4d784067ac3ae1a0d878c0ed34d',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                code: ''
            }
        }).then((response) => {
            expect(response.status).to.eq(200),
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4d784067ac3ae1a0d878c0ed34d',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.code).to.eq('test13');
            });
        })
    })

    it('Patch a not active status', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4d792b77ad598b1f75df00ad1dd',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                active_status: 'null'
            }
        }).then((response) => {
            expect(response.status).to.eq(500),
            expect(response.body.message).to.eq('invalid enum value null');
        })
    })

    it('Patch status INACTIVE and check status changes',() =>{
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4dfe2037849b6caebf7ee72d0ec',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                active_status: 'INACTIVE'
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4dfe2037849b6caebf7ee72d0ec',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.active_status).to.eq('INACTIVE');
            });
        })
    })

    it('Patch status ACTIVE and check status changes',() =>{
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4dfe2037849b6caebf7ee72d0ec',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                active_status: 'ACTIVE'
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4dfe2037849b6caebf7ee72d0ec',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.active_status).to.eq('ACTIVE');
            });
        })
    })

    it('Patch status SUSPENDED and check status changes',() =>{
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4dfe2037849b6caebf7ee72d0ec',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                active_status: 'SUSPENDED'
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
        })
    })

    it('Patch a customer not token', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4dfe2037849b6caebf7ee72d0ec',
            failOnStatusCode: false,
            body:{
                code: 'abcd002'
            }
        }).then((response) => {
            expect(response.status).to.eq(401)
        })
    })

    it('Patch a customer not customeID',() =>{
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                code: 'abcd001'
            }
        }).then((response) => {
            expect(response.status).to.eq(404)
        })
    })

    it('Patch a deleted customer code ', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4d4426b76feb3395a1aa43b09b6',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body:{
                code: 'abcd002'
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4d4426b76feb3395a1aa43b09b6',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.code).to.eq('test11');
            });
        })
    })

//Deleted//
it('Delete a customer and verify status is SUSPENDED', () => {
    const customerId = '0190c52157467464baa6994127c3f34f'; // เปลี่ยน ID ทุกครั้งที่จะเทส
    cy.wait(1000); 
    cy.request({
        method: 'DELETE',
        url: `http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/${customerId}`,
        headers: {
            'Authorization': `Bearer ${token}`
        }
    }).then((response) => {
        expect(response.status).to.eq(200);
        cy.request({
            method: 'GET',
            url: `http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/${customerId}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200); 
            expect(response.body.active_status).to.eq('SUSPENDED');
        });
    });
});


    it('Duplicate customer deleted', () => {
        cy.wait(1000)
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c4d4426b76feb3395a1aa43b09b6',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
        })
    })

    it('DELETE a customer without token', () => {
        cy.wait(1000); 
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers/0190c40b2d7179d9b51bb4ab268c34a1',
            failOnStatusCode: false, 
        }).then((response) => {
            expect(response.status).to.eq(401); 
        });
    });

    it('DELETE a customer without specifying customerID', () => {
        cy.wait(1000); // การรอ 1 วินาทีอาจไม่จำเป็นหาก API ทำงานได้เร็ว
    
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/customers', // URL ที่ไม่มี customerID
            failOnStatusCode: false, // ป้องกัน Cypress จากการล้มเหลวอัตโนมัติหากสถานะไม่เป็น 2xx
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            // ตรวจสอบว่าสถานะรหัสตอบกลับเป็น 404 Not Found
            expect(response.status).to.eq(404);
        });
    });
    
});
