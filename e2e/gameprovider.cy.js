describe('Test API Gameprovider', () => {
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
    it('Get game providers list',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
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

    it('Get game providers list with specified size', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers?size=2',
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
    
    
    it('Get game providers list page 2', () => {
        cy.wait(1000); 
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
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

    it('Get game providers status = ACTIVE', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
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

    it('Get game providers status = INACTIVE', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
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

    it('Get game providers status = SUSPENDED', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                active_status: 'SUSPENDED'
            }
        }).then((response) => {
            expect(response.body).to.have.property('data');
            response.body.data.forEach(customer => {
                expect(customer.active_status).to.eq('SUSPENDED');
            });
        });
    });

    
    it('Get game providers name', () => {
        cy.wait(1000);
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            qs: {
                name: 'gametest01'
            }
        }).then((response) => {
            expect(response.body).to.have.property('data'); 
            const gameProvider = response.body.data.find(provider => provider.name === 'gametest01');
            expect(gameProvider).to.not.be.undefined; 
            expect(gameProvider.name).to.eq('gametest01'); 
        });
    });

    it('Get game providers ID',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193b45073ac72c9a97beeac7b2032c7',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('id');
            expect(response.body.id).to.eq('0193b45073ac72c9a97beeac7b2032c7');

        });
    })

    it('Get gameprovidersID delete',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193b4507cb37dac95fb1e33bb0dcb6b',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.active_status).to.eq('SUSPENDED');
        });
    })

    it('Get game providers list not token',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(401);
        });
    }) 

//Post//
    it('Post a game providers true', () => {
        cy.wait(1000);
        const randomNumber = Math.floor(Math.random() * 10000);
        const postData = {
            exchange: 30,
            name: `gametest${randomNumber}`,
            variable: 'user,Secretkey,Authcode,suser,spass,security'
        };
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: postData
        }).then((response) => {
            expect(response.status).to.eq(200);
            const gameProviderId = response.body.game_provider_id;
            cy.request({
                method: 'GET',
                url: `http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/${gameProviderId}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((getResponse) => {
                expect(getResponse.status).to.eq(200);
                expect(getResponse.body).to.have.property('id', gameProviderId);
                expect(getResponse.body).to.have.property('name', postData.name);
                expect(getResponse.body).to.have.property('variable', postData.variable);
                const getVariables = getResponse.body.variables.map(v => v.name).sort();
                const postVariables = postData.variable.split(',').sort();
                expect(getVariables).to.deep.eq(postVariables);
            });
        });
    });

    it('Post a game providers duplicated name', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                exchange: 0,
                name: `gametest01`,
                variable: 'user,Secretkey,Authcode,suser,spass,security'
            }
        }).then((response) => {
            expect(response.status).to.eq(409);
        });
    });


    it('Post a game providers not exchange', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                exchange: null,
                name: `gametest${randomNumber}`,
                variable: 'user,Secretkey,Authcode,suser,spass,security'
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('game_provider_id'); 
        });
    });

    it('Post a game providers not name', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                exchange: 40,
                name: ``,
                variable: 'user,Secretkey,Authcode,suser,spass,security'
            }
        }).then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body).to.not.be.undefined;
            expect(response.body).to.have.property('message');
            expect(response.body.message).to.eq('name required');
        });
    });

    it('Post a game providers not variable', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                exchange: 40,
                name: `gametest${randomNumber}`,
                variable: ''
            }
        }).then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body).to.not.be.undefined;
            expect(response.body).to.have.property('message');
            expect(response.body.message).to.eq('variable required');
        });
    });

    it('Post a game providers not token', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            failOnStatusCode: false,
            headers: {
                'Authorization': ``
            },
            body: {
                exchange: 40,
                name: `gametest${randomNumber}`,
                variable: ''
            }
        }).then((response) => {
            expect(response.status).to.eq(401)
            expect(response.body).to.not.be.undefined;
            expect(response.body).to.have.property('message');
            expect(response.body.message).to.eq('Unauthorized.');
        })
    })

//PATCH
    it('PATCH exchange_rate status = INACTIVE', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193b433d5c773df95f48118641ea742',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                active_status: 'INACTIVE',
                exchange_rate: 44
              }
        }).then((response) => {
            expect(response.status).to.eq(200);
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193b433d5c773df95f48118641ea742',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.active_status).to.eq('INACTIVE');
                expect(response.body.exchange_rate).to.eq(44);
            });
        });
    });

    it('PATCH exchange_rate status = ACTIVE', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193b433d5c773df95f48118641ea742',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                active_status: 'ACTIVE'
              }
        }).then((response) => {
            expect(response.status).to.eq(200);
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193b433d5c773df95f48118641ea742',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.active_status).to.eq('ACTIVE');
            });
        });
    });

    it('PATCH a game providers not token', () => {
        cy.wait(1000)
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/019096b60b237cc08fa1abab0f8b26ca',
            failOnStatusCode: false,
            body: {
                active_status: 'INACTIVE',
                exchange_rate: 44
            }
        }).then((response) => {
            expect(response.status).to.eq(401);
            expect(response.body).to.not.be.undefined;
            expect(response.body).to.have.property('message');
            expect(response.body.message).to.eq('Unauthorized.');
        });
    });

    it('PATCH a game providers not groupID', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                ctive_status: 'INACTIVE',
                exchange_rate: 44
            }
        }).then((response) => {
            expect(response.status).to.eq(404);
        });
    });

    it('PATCH a game providers not data ', () => {
        cy.wait(1000)
        const randomNumber = Math.floor(Math.random() * 10000);
        cy.request({
            method: 'PATCH',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193ab0ea5f87eeab33afdc613b7c5aa',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: {
                active_status: '',
                exchange_rate: null

            }
        }).then((response) => {
            expect(response.status).to.eq(500);
            expect(response.body).to.not.be.undefined;
            expect(response.body).to.have.property('message');
            //expect(response.body.message).to.eq('invalid enum value');
        });
    });

    
    //Deleted//
    it('Deleted game providers', () => {
        cy.wait(1000)
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193ab07b0d5776aa9d19be1cb730d4d',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
            cy.request({
                method: 'GET',
                url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193ab07b0d5776aa9d19be1cb730d4d',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.active_status).to.eq('SUSPENDED');
            });
        })
    })

    it('Duplicate game providers deleted', () => {
        cy.wait(1000)
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193ab086b5c791abe928e16021eff46',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
        })
    })

    it('DELETE a game providers not token', () => {
        cy.wait(1000)
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers/0193ab086b5c791abe928e16021eff46',
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(401)
        })
    })

    it('DELETE a gameproviders not gameprovidersID',() =>{
        cy.wait(1000)
        cy.request({
            method: 'DELETE',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/game-providers',
            failOnStatusCode: false,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(404)
        })
    })


})