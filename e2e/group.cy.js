describe('Test API Groups', () => {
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
    it('Get Group list',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('data');
            response.body.data.forEach(customer => {
            expect(customer).to.have.property('id');})
        });
    });

    it('Get groups list with specified size', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups?size=2',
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
    
    
    it('Get groups list page 2', () => {
        cy.wait(1000); 
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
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

    it('Get Group status = ACTIVE', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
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

    it('Get Group status = INACTIVE', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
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

    it('Get Group status = SUSPENDED & include_deleted = true', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                active_status: 'SUSPENDED',
                include_deleted: true
            }
        }).then((response) => {
            expect(response.body).to.have.property('data');
            response.body.data.forEach(groups => {
                expect(groups.active_status).to.eq('SUSPENDED');
            });
        });
    });

    it('Get Group with status SUSPENDED and include_deleted = false', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                active_status: 'SUSPENDED',
                include_deleted: false
            }
        }).then((response) => {
            expect(response.status).to.eq(200);

            expect(response.body).to.have.property('data').that.is.an('array');
    
            const hasSuspendedStatus = response.body.data.some(
                (group) => group.active_status === 'SUSPENDED'
            );
    
            expect(hasSuspendedStatus).to.be.false; 
        });
    });
    

    it('Get Group status and ensure no SUSPENDED status', () => {
        cy.wait(1000); 
    
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                include_deleted: false
            }
        }).then((response) => {
            expect(response.body).to.have.property('data');
            cy.log('Group data:', JSON.stringify(response.body.data));
            const suspendedGroups = response.body.data.filter(groups => groups.active_status === 'SUSPENDED');
            expect(suspendedGroups).to.have.length(0, 'Expected no groups with status SUSPENDED');
        });
    });


    it('Verify all groups have external_org = true', () => {
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                external_org: 'true'
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('data').that.is.an('array');
            response.body.data.forEach(group => {
                expect(group).to.have.property('external_org', true);
            });
            cy.log(`Checked ${response.body.data.length} groups for external_org = true`);
        });
    });
    
    it('Verify all groups have external_org = false', () => {
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                external_org: 'false'
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('data').that.is.an('array');
            response.body.data.forEach(group => {
                expect(group).to.have.property('external_org', false);
            });
            cy.log(`Checked ${response.body.data.length} groups for external_org = false`);
        });
    });

    it('Get GroupID',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/0190c42f034075708e5a71d3643c4a82',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.id).to.eq('0190c42f034075708e5a71d3643c4a82');
            expect(response.body.name).to.eq('test03');
        });
    })

    it('Get GroupID delete',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938b02e9f0702eb068858009b9ee62',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
        });
    })

    it('Get Group list not token',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(401);
        });
    }) 

//Post//
    it('Post a Group true', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                external_org: true,
                group_name: `test${randomNumber}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('id');
        });
    });


    it('Post a Group false & custom id', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                external_org: false,
                group_name: `test${randomNumber}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('id');
        });
    });

    it('Post a Group duplicated name', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                external_org: false,
                group_name: 'testx109'
            }
        }).then((response) => {
            expect(response.status).to.eq(409);

        });
    });

    it('Post a Group not name', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                external_org: false,
                group_name: ''
            }
        }).then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body.message).to.eq('group_name required'); //ต้องรอแก้ Errro ข้อความ
        });
    });

    it('Post a Group not external_org', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                external_org: null,
                group_name: `test${randomNumber}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
        });
    });


    it('Post a Group not token', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            failOnStatusCode: false,
            body: {
                external_org: true,
                group_name: `test${randomNumber}`
            }
        }).then((response) => {
            expect(response.status).to.eq(401);
        })
    })

//PATCH
    it('PATCH status,name,enable,external', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938aeb8ddb75f18322f80dccc5eba7',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                active_status: 'ACTIVE',
                updated_by: 'abcd100',
                enable_2fa: false,
                external_org: false,
                group_name: 'efgh100'
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938aeb8ddb75f18322f80dccc5eba7',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.active_status).to.eq('ACTIVE');
                expect(response.body.enable_2fa).to.eq(false);
                expect(response.body.external_org).to.eq(false);
                expect(response.body.name).to.eq('efgh100');
            });
        });
    });

    it('PATCH status,name,enable,external V2', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938aeb8ddb75f18322f80dccc5eba7',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                active_status: 'INACTIVE',
                enable_2fa: true,
                external_org: true,
                group_name: 'efgh200'
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938aeb8ddb75f18322f80dccc5eba7',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.active_status).to.eq('INACTIVE');
                expect(response.body.enable_2fa).to.eq(true);
                expect(response.body.external_org).to.eq(true);
                expect(response.body.name).to.eq('efgh200');
            });
        });
    });

    it('PATCH  a not group name' , () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938aeb8ddb75f18322f80dccc5eba7',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                group_name: ''
            }
        }).then((response) => {
            expect(response.status).to.eq(400);
        });
    });

    it('PATCH a Group not token', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938aeb8ddb75f18322f80dccc5eba7',
            failOnStatusCode: false,
            body: {
                active_status: 'INACTIVE',
                enable_2fa: true,
                external_org: true,
                group_name: 'efgh200'
            }
        }).then((response) => {
            expect(response.status).to.eq(401);

        });
    });

    it('PATCH a Group not groupID', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                active_status: 'INACTIVE',
                enable_2fa: true,
                external_org: true,
                group_name: 'efgh200'
            }
        }).then((response) => {
            expect(response.status).to.eq(404);
        });
    });

    it('PATCH a Group not active status ', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938aeb8ddb75f18322f80dccc5eba7',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                active_status: 'null',
                enable_2fa: true,
                external_org: true,
                group_name: 'aaaa001',

            }
        }).then((response) => {
            expect(response.status).to.eq(500);
            expect(response.body.message).to.eq('invalid enum value null');
        });
    });

    it('PATCH a Group not enable_2fa&external_org ', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938aeb8ddb75f18322f80dccc5eba7',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                enable_2fa: null,
                external_org: null
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
        });
    });

    it('PATCH  a Group group_name duplicated' , () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/01938aeb8ddb75f18322f80dccc5eba7',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                active_status: 'ACTIVE',
                enable_2fa: false,
                external_org: false,
                group_name: 'test6161'
            }
        }).then((response) => {
            expect(response.status).to.eq(409);
        });
    });

    //Deleted//
    it('Deleted Group', () => {
        cy.wait(1000)
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/019386d618027712ad5ec6fab09b97a4',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/019386d618027712ad5ec6fab09b97a4',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.body.active_status).to.eq('SUSPENDED');
            });
        });
    })

    it('Duplicate Group deleted', () => {
        cy.wait(1000)
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/019386d618027712ad5ec6fab09b97a4',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
        })
    })

    it('DELETE a Group not token', () => {
        cy.wait(1000)
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups/019386d618027712ad5ec6fab09b97a4',
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(401)
        })
    })

    it('DELETE a Group not customeID',() =>{
        cy.wait(1000)
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/groups',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(404)
        })
    })


})