app.post('/newUser', async (req,res) =>{
    try {
        const data = req.body;

        const newId = await userService.addUser(data);

        res.status(201).json({
            mensagem:"Usuário criado com sucesso!",
            id: newId
        });
    } catch (error) {
        res.status(400).json({erro: error.message});
    }
})
